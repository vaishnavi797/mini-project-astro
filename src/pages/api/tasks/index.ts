import type { APIRoute } from 'astro';
import type { Task } from '../../../types/task';

export const GET: APIRoute = async ({ locals }) => {
  const env = (locals as any).runtime.env;
  const kv = env.TASKS_KV;

  if (!kv) {
    return new Response(JSON.stringify({ error: 'KV connection failure' }), { status: 500 });
  }

  const { keys } = await kv.list({ prefix: 'task:' });
  const tasks: Task[] = [];

  for (const key of keys) {
    const task = await kv.get(key.name, 'json');
    if (task) tasks.push(task as Task);
  }

  // Sorting
  tasks.sort((a, b) => b.createdAt - a.createdAt);

  return new Response(JSON.stringify(tasks), {
    status: 200,
    headers: { 'Content-Type': 'application/json' }
  });
};

export const POST: APIRoute = async ({ request, locals }) => {
  const env = (locals as any).runtime.env;
  const kv = env.TASKS_KV;

  if (!kv) {
    return new Response(JSON.stringify({ error: 'KV connection failure' }), { status: 500 });
  }

  try {
    const body = await request.json();
    const { title, description, priority, dueDate } = body;

    // Validation
    if (!title) {
      return new Response(JSON.stringify({ error: 'title required' }), { status: 400 });
    }
    if (!description || description.length < 10) {
      return new Response(JSON.stringify({ error: 'description minimum 10 characters' }), { status: 400 });
    }
    const dueTimestamp = new Date(dueDate).getTime();
    if (isNaN(dueTimestamp) || dueTimestamp < Date.now()) {
      return new Response(JSON.stringify({ error: 'due date cannot be past' }), { status: 400 });
    }

    const id = crypto.randomUUID();
    const newTask: Task = {
      id,
      title,
      description,
      priority: priority || 'medium',
      status: 'pending',
      dueDate: dueTimestamp,
      createdAt: Date.now(),
      updatedAt: Date.now()
    };

    await kv.put(`task:${id}`, JSON.stringify(newTask));

    return new Response(JSON.stringify(newTask), {
      status: 201,
      headers: { 'Content-Type': 'application/json' }
    });
  } catch (error) {
    return new Response(JSON.stringify({ error: 'invalid payload' }), { status: 400 });
  }
};
