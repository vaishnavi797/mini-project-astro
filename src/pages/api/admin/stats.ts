import type { APIRoute } from 'astro';
import type { Task, TaskStats } from '../../../types/task';

export const GET: APIRoute = async ({ locals }) => {
  const env = (locals as any).runtime.env;
  const kv = env.TASKS_KV;

  if (!kv) return new Response(JSON.stringify({ error: 'KV connection failure' }), { status: 500 });

  const { keys } = await kv.list({ prefix: 'task:' });
  let total = 0;
  let completed = 0;
  let pending = 0;

  for (const key of keys) {
    const task = await kv.get(key.name, 'json') as Task | null;
    if (task) {
      total++;
      if (task.status === 'completed') completed++;
      else if (task.status === 'pending') pending++;
    }
  }

  const stats: TaskStats = { total, completed, pending };

  return new Response(JSON.stringify(stats), {
    status: 200,
    headers: { 'Content-Type': 'application/json' }
  });
};
