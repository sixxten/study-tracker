export type TaskPriority = 'low' | 'medium' | 'high';
export type TaskStatus = 'todo' | 'in_progress' | 'done';

export interface Task {
  id: string;
  title: string;
  subject: string;
  deadline: string;
  priority: TaskPriority;
  status: TaskStatus;
  description?: string;
}
