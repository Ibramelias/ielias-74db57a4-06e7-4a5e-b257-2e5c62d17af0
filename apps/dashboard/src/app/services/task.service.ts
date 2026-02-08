import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';

// hardcoded for now, same as auth - should pull from env
const API = 'http://localhost:3333';

export interface Task {
  id: string;
  title: string;
  description: string;
  status: 'todo' | 'in_progress' | 'done';
  category: 'work' | 'personal' | 'other';
  priority: number;
  organizationId: string;
  createdById: string;
  createdAt: string;
  updatedAt: string;
}

@Injectable({ providedIn: 'root' })
export class TaskService {
  constructor(private http: HttpClient) {}

  list(category?: string, status?: string) {
    let params = new HttpParams();
    if (category) params = params.set('category', category);
    if (status) params = params.set('status', status);
    return this.http.get<Task[]>(`${API}/tasks`, { params });
  }

  create(task: Partial<Task>) {
    return this.http.post<Task>(`${API}/tasks`, task);
  }

  update(id: string, task: Partial<Task>) {
    return this.http.put<Task>(`${API}/tasks/${id}`, task);
  }

  delete(id: string) {
    return this.http.delete(`${API}/tasks/${id}`);
  }
}
