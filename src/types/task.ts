export interface Task {
  id: string;
  title: string;
  description: string;
  priority: 'low' | 'medium' | 'high';
  status: 'pending' | 'in-progress' | 'completed';
  dueDate: number;
  createdAt: number;
  updatedAt: number;
}

export interface TaskStats {
  total: number;
  completed: number;
  pending: number;
}
