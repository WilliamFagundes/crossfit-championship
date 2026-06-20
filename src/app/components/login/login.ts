import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { NgIf } from '@angular/common';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule, NgIf],
  templateUrl: './login.html',
  styleUrls: ['./login.css'],
})
export class Login {
  username = '';
  password = '';
  error = '';
  loading = false;

  constructor(private auth: AuthService, private router: Router) {}

  login(): void {
    this.error = '';
    this.loading = true;
    this.auth.login(this.username, this.password).subscribe({
      next: result => {
        this.loading = false;
        if (result.success) {
          const user = this.auth.currentUser();
          if (user?.role?.toLowerCase() === 'admin') {
            this.router.navigate(['/admin/dashboard']);
          } else {
            this.router.navigate(['/leaderboard']);
          }
        } else {
          this.error = result.message;
        }
      },
      error: () => {
        this.loading = false;
        this.error = 'Erro de conexão com o servidor.';
      }
    });
  }
}
