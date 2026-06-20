import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { NgFor, NgIf, SlicePipe } from '@angular/common';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { CompetitionService, LeaderboardEntry } from '../../services/competition.service';

@Component({
  selector: 'app-leaderboard',
  standalone: true,
  imports: [FormsModule, NgFor, NgIf, SlicePipe],
  templateUrl: './leaderboard.html',
  styleUrls: ['./leaderboard.css'],
})
export class Leaderboard implements OnInit {
  leaderboard: LeaderboardEntry[] = [];
  workouts: { id: number; nome: string }[] = [];
  selectedTipo = '';
  selectedCategoriaId = 0;
  tipos = ['', 'mista', 'masculina', 'feminina'];
  categorias: { id: number; nome: string }[] = [];

  constructor(
    private competition: CompetitionService,
    public auth: AuthService,
    private router: Router
  ) {}

  voltar(): void {
    if (this.router.url.startsWith('/admin')) {
      this.router.navigate(['/admin/dashboard']);
    } else {
      this.router.navigate(['/login']);
    }
  }

  logout(): void {
    this.auth.logout();
    this.router.navigate(['/login']);
  }

  ngOnInit(): void {
    this.competition.getWorkouts().subscribe({ next: w => this.workouts = w, error: e => console.error('[Leaderboard] workouts:', e) });
    this.competition.getCategories().subscribe({ next: c => this.categorias = c, error: e => console.error('[Leaderboard] categories:', e) });
    this.loadLeaderboard();
  }

  loadLeaderboard(): void {
    this.competition.getLeaderboard(
      this.selectedTipo || undefined,
      this.selectedCategoriaId || undefined
    ).subscribe({ next: lb => this.leaderboard = lb, error: e => console.error('[Leaderboard] data:', e) });
  }

  getCatName(id: number): string {
    return this.categorias.find(c => c.id === id)?.nome || '';
  }
}
