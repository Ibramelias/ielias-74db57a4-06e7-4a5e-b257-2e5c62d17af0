import { Injectable, signal, computed } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { Observable, tap } from 'rxjs';

// todo: move to env
const API = 'http://localhost:3333';
const TOKEN_KEY = 'task_mgmt_token';
const USER_KEY = 'task_mgmt_user';

export interface User {
  id: string;
  email: string;
  organizationId: string;
  role: string;
}

@Injectable({ providedIn: 'root' })
export class AuthService {
  private token = signal<string | null>(localStorage.getItem(TOKEN_KEY));
  private user = signal<User | null>(null);

  isAuthenticated = computed(() => !!this.token());
  currentUser = computed(() => this.user());

  constructor(private http: HttpClient, private router: Router) {
    const u = localStorage.getItem(USER_KEY);
    if (u) this.user.set(JSON.parse(u) as User);
  }

  login(email: string, password: string): Observable<{ access_token: string; user: User }> {
    return this.http.post<{ access_token: string; user: User }>(`${API}/auth/login`, { email, password }).pipe(
      tap((res) => {
        localStorage.setItem(TOKEN_KEY, res.access_token);
        localStorage.setItem(USER_KEY, JSON.stringify(res.user));
        this.token.set(res.access_token);
        this.user.set(res.user);
      })
    );
  }

  logout() {
    localStorage.removeItem(TOKEN_KEY);
    localStorage.removeItem(USER_KEY);
    this.token.set(null);
    this.user.set(null);
    this.router.navigate(['/login']);
  }

  getToken(): string | null {
    return this.token();
  }
}
