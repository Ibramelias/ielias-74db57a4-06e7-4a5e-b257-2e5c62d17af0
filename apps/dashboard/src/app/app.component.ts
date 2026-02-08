import { Component } from '@angular/core';
import { RouterOutlet, RouterLink, RouterLinkActive } from '@angular/router';
import { CommonModule } from '@angular/common';
import { AuthService } from './services/auth.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, RouterOutlet, RouterLink, RouterLinkActive],
  template: `
    <nav class="bg-slate-800 text-white px-4 py-3 flex justify-between items-center" *ngIf="auth.isAuthenticated()">
      <a routerLink="/tasks" routerLinkActive="font-bold" class="text-xl">Task Manager</a>
      <div class="flex gap-4">
        <a routerLink="/tasks" routerLinkActive="underline">Tasks</a>
        <a routerLink="/audit" routerLinkActive="underline" *ngIf="showAuditLink()">Audit Log</a>
        <button (click)="auth.logout()" class="bg-slate-600 hover:bg-slate-500 px-3 py-1 rounded">Logout</button>
      </div>
    </nav>
    <main class="min-h-screen bg-slate-50">
      <router-outlet></router-outlet>
    </main>
  `,
})
export class AppComponent {
  constructor(public auth: AuthService) {}

  showAuditLink(): boolean {
    const role = this.auth.currentUser()?.role;
    return role === 'owner' || role === 'admin';
  }
}
