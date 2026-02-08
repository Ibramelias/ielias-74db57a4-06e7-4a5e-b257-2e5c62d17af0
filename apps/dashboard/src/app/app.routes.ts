import { Routes } from '@angular/router';
import { authGuard } from './guards/auth.guard';

export const routes: Routes = [
  { path: '', redirectTo: 'tasks', pathMatch: 'full' },
  { path: 'login', loadComponent: () => import('./pages/login/login.component').then((m) => m.LoginComponent) },
  {
    path: 'tasks',
    loadComponent: () => import('./pages/tasks/tasks.component').then((m) => m.TasksComponent),
    canActivate: [authGuard],
  },
  {
    path: 'audit',
    loadComponent: () => import('./pages/audit/audit.component').then((m) => m.AuditComponent),
    canActivate: [authGuard],
  },
  { path: '**', redirectTo: 'tasks' },
];
