export interface ITask {
  id: string;
  title: string;
  description: string;
  status: TaskStatus;
  category: TaskCategory;
  priority: number; // For ordering/sorting
  organizationId: string;
  createdById: string;
  createdAt: Date;
  updatedAt: Date;
}

export enum TaskStatus {
  Todo = 'todo',
  InProgress = 'in_progress',
  Done = 'done',
}

export enum TaskCategory {
  Work = 'work',
  Personal = 'personal',
  Other = 'other',
}
