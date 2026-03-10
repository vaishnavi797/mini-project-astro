import type { APIRoute } from 'astro';

export const DELETE: APIRoute = async ({ params, locals }) => {
  const { id } = params;
  const env = (locals as any).runtime.env;
  const kv = env.TASKS_KV;

  if (!kv) return new Response(JSON.stringify({ error: 'KV connection failure' }), { status: 500 });

  const existingTask = await kv.get(`task:${id}`, 'json');
  if (!existingTask) {
    return new Response(JSON.stringify({ error: 'task not found' }), { status: 404 });
  }

  await kv.delete(`task:${id}`);
  return new Response(JSON.stringify({ message: "Task deleted successfully" }), { status: 200 });
};
