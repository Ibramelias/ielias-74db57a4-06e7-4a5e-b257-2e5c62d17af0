import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';

interface AuditEntry {
  id: string;
  userId: string;
  action: string;
  resourceType: string;
  resourceId: string;
  details: string;
  ipAddress: string;
  createdAt: string;
}

@Component({
  selector: 'app-audit',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="max-w-4xl mx-auto p-4 md:p-8">
      <h1 class="text-2xl font-bold text-slate-800 mb-6">Audit Log</h1>
      <div class="bg-white rounded-xl shadow overflow-hidden">
        <table class="w-full text-sm">
          <thead class="bg-slate-100">
            <tr>
              <th class="text-left p-3">Time</th>
              <th class="text-left p-3">Action</th>
              <th class="text-left p-3">Resource</th>
              <th class="text-left p-3">User</th>
            </tr>
          </thead>
          <tbody>
            <tr *ngFor="let e of logs" class="border-t border-slate-200">
              <td class="p-3">{{ e.createdAt | date:'short' }}</td>
              <td class="p-3">{{ e.action }}</td>
              <td class="p-3">{{ e.resourceType }}/{{ e.resourceId }}</td>
              <td class="p-3">{{ e.userId }}</td>
            </tr>
          </tbody>
        </table>
        <p *ngIf="logs.length === 0" class="p-6 text-slate-500">no entries yet</p>
      </div>
    </div>
  `,
})
export class AuditComponent implements OnInit {
  private http = inject(HttpClient);
  logs: AuditEntry[] = [];

  ngOnInit() {
    this.http.get<AuditEntry[]>('http://localhost:3333/audit-log').subscribe((res) => (this.logs = res));
  }
}
