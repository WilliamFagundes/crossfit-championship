import { Component, OnInit } from '@angular/core';
import { NgFor, NgIf } from '@angular/common';
import { Router, RouterLink } from '@angular/router';
import { forkJoin } from 'rxjs';
import { AuthService } from '../../services/auth.service';
import { CompetitionService, LeaderboardEntry } from '../../services/competition.service';

@Component({
  selector: 'app-admin-dashboard',
  standalone: true,
  imports: [NgFor, NgIf, RouterLink],
  templateUrl: './admin-dashboard.html',
  styleUrls: ['./admin-dashboard.css'],
})
export class AdminDashboard implements OnInit {
  userNome = '';
  totalWorkouts = 0;
  totalTeams = 0;
  totalCategories = 0;
  top3: LeaderboardEntry[] = [];

  constructor(
    public auth: AuthService,
    private competition: CompetitionService,
    private router: Router
  ) {}

  logout(): void {
    this.auth.logout();
    this.router.navigate(['/login']);
  }

  ngOnInit(): void {
    this.userNome = this.auth.currentUser()?.nome || '';

    // Debug: test request individual
    this.competition.getWorkouts().subscribe({
      next: w => console.log('[Dashboard] getWorkouts individual:', w?.length, 'items'),
      error: e => console.error('[Dashboard] getWorkouts individual ERROR:', e)
    });

    console.log('[Dashboard] iniciando forkJoin');
    forkJoin({
      workouts: this.competition.getWorkouts(),
      teams: this.competition.getTeams(),
      categories: this.competition.getCategories(),
      leaderboard: this.competition.getLeaderboard(),
    }).subscribe({
      next: ({ workouts, teams, categories, leaderboard }) => {
        console.log('[Dashboard] forkJoin dados recebidos:', { workouts: workouts.length, teams: teams.length, categories: categories.length, leaderboard: leaderboard.length });
        this.totalWorkouts = workouts.length;
        this.totalTeams = teams.length;
        this.totalCategories = categories.length;
        this.top3 = leaderboard.slice(0, 3);
        console.log('[Dashboard] após atribuir:', { totalWorkouts: this.totalWorkouts, totalTeams: this.totalTeams });
      },
      error: (err) => console.error('[Dashboard] forkJoin error:', err)
    });
  }
}
