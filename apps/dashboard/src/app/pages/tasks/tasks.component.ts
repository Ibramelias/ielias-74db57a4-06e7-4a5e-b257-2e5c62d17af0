import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { CdkDragDrop, DragDropModule, moveItemInArray, transferArrayItem } from '@angular/cdk/drag-drop';
import { TaskService, Task } from '../../services/task.service';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-tasks',
  standalone: true,
  imports: [CommonModule, FormsModule, DragDropModule],
  template: `
    <div class="max-w-6xl mx-auto p-4 md:p-8">
      <div class="flex flex-col md:flex-row gap-4 mb-6">
        <select [(ngModel)]="filterCategory" (ngModelChange)="loadTasks()"
          class="px-4 py-2 border rounded-lg">
          <option value="">All Categories</option>
          <option value="work">Work</option>
          <option value="personal">Personal</option>
          <option value="other">Other</option>
        </select>
        <select [(ngModel)]="filterStatus" (ngModelChange)="loadTasks()"
          class="px-4 py-2 border rounded-lg">
          <option value="">All Statuses</option>
          <option value="todo">Todo</option>
          <option value="in_progress">In Progress</option>
          <option value="done">Done</option>
        </select>
        <button *ngIf="canEdit()" (click)="showCreate = true"
          class="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700">+ New Task</button>
      </div>

      <!-- Create/Edit Modal -->
      <div *ngIf="showCreate || editingTask" class="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4"
        (click)="closeModal()">
        <div class="bg-white rounded-xl p-6 w-full max-w-md" (click)="$event.stopPropagation()">
          <h2 class="text-xl font-bold mb-4">{{ editingTask ? 'Edit Task' : 'New Task' }}</h2>
          <form (ngSubmit)="saveTask()" class="space-y-3">
            <input [(ngModel)]="form.title" name="title" placeholder="Title" required
              class="w-full px-4 py-2 border rounded-lg">
            <textarea [(ngModel)]="form.description" name="desc" placeholder="Description"
              class="w-full px-4 py-2 border rounded-lg" rows="2"></textarea>
            <select [(ngModel)]="form.category" name="cat" class="w-full px-4 py-2 border rounded-lg">
              <option value="work">Work</option>
              <option value="personal">Personal</option>
              <option value="other">Other</option>
            </select>
            <select [(ngModel)]="form.status" name="status" class="w-full px-4 py-2 border rounded-lg">
              <option value="todo">Todo</option>
              <option value="in_progress">In Progress</option>
              <option value="done">Done</option>
            </select>
            <div class="flex gap-2 justify-end">
              <button type="button" (click)="closeModal()" class="px-4 py-2 border rounded-lg">Cancel</button>
              <button type="submit" class="px-4 py-2 bg-indigo-600 text-white rounded-lg">Save</button>
            </div>
          </form>
        </div>
      </div>

      <div cdkDropListGroup class="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div *ngFor="let col of columns" class="bg-slate-100 rounded-xl p-4 min-h-[300px]">
          <h3 class="font-semibold text-slate-700 mb-3">{{ col.label }}</h3>
          <div cdkDropList [cdkDropListData]="col.tasks" [cdkDropListDisabled]="!canEdit()" (cdkDropListDropped)="drop($event, col.status)"
            class="space-y-2 min-h-[200px]">
            <div *ngFor="let t of col.tasks" [cdkDragDisabled]="!canEdit()" cdkDrag
              class="bg-white p-3 rounded-lg shadow cursor-move border border-slate-200">
              <div class="flex justify-between">
                <span class="font-medium">{{ t.title }}</span>
                <span class="text-xs px-2 py-0.5 rounded bg-slate-200">{{ t.category }}</span>
              </div>
              <p class="text-sm text-slate-500 mt-1 line-clamp-2">{{ t.description }}</p>
              <div class="flex gap-2 mt-2" *ngIf="canEdit()">
                <button (click)="edit(t)" class="text-indigo-600 text-sm">edit</button>
                <button (click)="deleteTask(t)" class="text-red-600 text-sm">delete</button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  `,
})
export class TasksComponent implements OnInit {
  private taskService = inject(TaskService);
  private auth = inject(AuthService);

  filterCategory = '';
  filterStatus = '';
  showCreate = false;
  editingTask: Task | null = null;
  form: { title: string; description: string; category: 'work' | 'personal' | 'other'; status: 'todo' | 'in_progress' | 'done' } = { title: '', description: '', category: 'work', status: 'todo' };
  columns: { label: string; status: 'todo' | 'in_progress' | 'done'; tasks: Task[] }[] = [
    { label: 'To Do', status: 'todo', tasks: [] },
    { label: 'In Progress', status: 'in_progress', tasks: [] },
    { label: 'Done', status: 'done', tasks: [] },
  ];

  ngOnInit() {
    this.loadTasks();
  }

  loadTasks() {
    const cat = this.filterCategory || undefined;
    const status = this.filterStatus || undefined;
    this.taskService.list(cat, status).subscribe((tasks) => {
      this.columns.forEach((c) => {
        c.tasks = tasks.filter((t) => t.status === c.status);
      });
    });
  }

  closeModal() {
    this.showCreate = false;
    this.editingTask = null;
    this.form = { title: '', description: '', category: 'work', status: 'todo' };
  }

  saveTask() {
    if (this.editingTask) {
      this.taskService.update(this.editingTask.id, this.form).subscribe(() => {
        this.closeModal();
        this.loadTasks();
      });
    } else {
      this.taskService.create(this.form).subscribe(() => {
        this.closeModal();
        this.loadTasks();
      });
    }
  }

  edit(t: Task) {
    this.editingTask = t;
    this.form = {
      title: t.title,
      description: t.description,
      category: t.category,
      status: t.status,
    };
  }

  deleteTask(t: Task) {
    if (confirm('Delete this task?')) {
      this.taskService.delete(t.id).subscribe(() => this.loadTasks());
    }
  }

  canEdit(): boolean {
    const r = this.auth.currentUser()?.role;
    return r === 'owner' || r === 'admin';
  }

  drop(event: CdkDragDrop<Task[]>, newStatus: 'todo' | 'in_progress' | 'done') {
    if (event.previousContainer === event.container) {
      moveItemInArray(event.container.data, event.previousIndex, event.currentIndex);
    } else {
      transferArrayItem(event.previousContainer.data, event.container.data, event.previousIndex, event.currentIndex);
      const task = event.container.data[event.currentIndex];
      this.taskService.update(task.id, { status: newStatus }).subscribe(() => {});
    }
  }
}
