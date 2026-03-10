import type { APIRoute } from 'astro';
import type { Task } from '../../../types/task';

export const GET: APIRoute = async ({ params, locals }) => {
  const { id } = params;
  const env = (locals as any).runtime.env;
  const kv = env.TASKS_KV;

  if (!kv) return new Response(JSON.stringify({ error: 'KV connection failure' }), { status: 500 });

  const task = await kv.get(`task:${id}`, 'json');
  if (!task) {
    return new Response(JSON.stringify({ error: 'task not found' }), { status: 404 });
  }

  return new Response(JSON.stringify(task), { status: 200 });
};

export const PUT: APIRoute = async ({ params, request, locals }) => {
  const { id } = params;
  const env = (locals as any).runtime.env;
  const kv = env.TASKS_KV;

  if (!kv) return new Response(JSON.stringify({ error: 'KV connection failure' }), { status: 500 });

  const existingTask = await kv.get(`task:${id}`, 'json') as Task | null;
  if (!existingTask) {
    return new Response(JSON.stringify({ error: 'task not found' }), { status: 404 });
  }

  try {
    const body = await request.json();
    const { title, description, priority, status, dueDate } = body;

    // Partial update logic
    const updatedTask: Task = {
      ...existingTask,
      title: title || existingTask.title,
      description: description || existingTask.description,
      priority: priority || existingTask.priority,
      status: status || existingTask.status,
      dueDate: dueDate ? new Date(dueDate).getTime() : existingTask.dueDate,
      updatedAt: Date.now()
    };

    // Validation
    if (title !== undefined && !title) return new Response(JSON.stringify({ error: 'title required' }), { status: 400 });
    if (description !== undefined && description.length < 10) return new Response(JSON.stringify({ error: 'description minimum 10 characters' }), { status: 400 });

    await kv.put(`task:${id}`, JSON.stringify(updatedTask));

    return new Response(JSON.stringify(updatedTask), { status: 200 });
  } catch (error) {
    return new Response(JSON.stringify({ error: 'invalid payload' }), { status: 400 });
  }
};

export const PATCH: APIRoute = async ({ params, request, locals }) => {
  const { id } = params;
  const env = (locals as any).runtime.env;
  const kv = env.TASKS_KV;

  if (!kv) return new Response(JSON.stringify({ error: 'KV connection failure' }), { status: 500 });

  const existingTask = await kv.get(`task:${id}`, 'json') as Task | null;
  if (!existingTask) {
    return new Response(JSON.stringify({ error: 'task not found' }), { status: 404 });
  }

  try {
    const body = await request.json();
    const { status } = body;

    if (!status) return new Response(JSON.stringify({ error: 'status required' }), { status: 400 });

    const updatedTask: Task = {
      ...existingTask,
      status,
      updatedAt: Date.now()
    };

    await kv.put(`task:${id}`, JSON.stringify(updatedTask));
    return new Response(JSON.stringify(updatedTask), { status: 200 });
  } catch (error) {
    return new Response(JSON.stringify({ error: 'invalid payload' }), { status: 400 });
  }
};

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
  return new Response(null, { status: 204 });
};
