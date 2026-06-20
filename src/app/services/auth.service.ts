import { Injectable, signal } from '@angular/core';
import { Observable, tap } from 'rxjs';
import { User } from '../models/user';
import { ApiService } from './api.service';

interface LoginResponse {
  success: boolean;
  message: string;
  user: User | null;
}

@Injectable({ providedIn: 'root' })
export class AuthService {
  currentUser = signal<User | null>(null);
  isLoggedIn = signal(false);
  isAdmin = signal(false);

  constructor(private api: ApiService) {
    const saved = localStorage.getItem('currentUser');
    if (saved) {
      const user = JSON.parse(saved) as User;
      this.currentUser.set(user);
      this.isLoggedIn.set(true);
      this.isAdmin.set(user.role?.toLowerCase() === 'admin');
    }
  }

  login(username: string, password: string): Observable<LoginResponse> {
    return this.api.post<LoginResponse>('/auth/login', { username, password }).pipe(
      tap(res => {
        if (res.success && res.user) {
          this.currentUser.set(res.user);
          this.isLoggedIn.set(true);
          this.isAdmin.set(res.user.role?.toLowerCase() === 'admin');
          localStorage.setItem('currentUser', JSON.stringify(res.user));
        }
      })
    );
  }

  logout(): void {
    this.currentUser.set(null);
    this.isLoggedIn.set(false);
    this.isAdmin.set(false);
    localStorage.removeItem('currentUser');
  }
}
