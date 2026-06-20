import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { forkJoin } from 'rxjs';
import { Workout } from '../../models/workout';
import { Team } from '../../models/team';
import { Category } from '../../models/category';
import { Score } from '../../models/score';
import { CompetitionService } from '../../services/competition.service';

interface ScoreEntry {
  teamId: number;
  nome: string;
  tipo: string;
  categoriaId: number;
  membros: string;
  valor: number;
  observacao: string;
  timeMin?: number;
  timeSec?: number;
}

@Component({
  selector: 'app-admin-scores',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './admin-scores.html',
  styleUrls: ['./admin-scores.css'],
})
export class AdminScores implements OnInit {
  workouts: Workout[] = [];
  categories: Category[] = [];
  teams: Team[] = [];
  selectedWorkout: Workout | null = null;
  selectedTipo = '';
  selectedCategoriaId = 0;
  entries: ScoreEntry[] = [];
  saved = false;
  loading = false;

  tipos = ['', 'mista', 'masculina', 'feminina'];
  private scoresCache: Map<string, Score> = new Map();

  constructor(
    private competition: CompetitionService,
    private router: Router
  ) {}

  voltar(): void {
    this.router.navigate(['/admin/dashboard']);
  }

  ngOnInit(): void {
    forkJoin({
      workouts: this.competition.getWorkouts(),
      categories: this.competition.getCategories(),
      teams: this.competition.getTeams(),
    }).subscribe(({ workouts, categories, teams }) => {
      this.workouts = workouts;
      this.categories = categories;
      this.teams = teams;
    });
  }

  selectWorkout(id: number): void {
    this.selectedWorkout = this.workouts.find(w => w.id === id) || null;
    if (!this.selectedWorkout) return;
    this.loading = true;
    this.competition.getScoresByWorkout(this.selectedWorkout.id).subscribe(scores => {
      this.scoresCache.clear();
      for (const s of scores) {
        this.scoresCache.set(`${s.teamId}-${s.workoutId}`, s);
      }
      this.buildEntries();
      this.loading = false;
    });
  }

  filterChange(): void {
    this.buildEntries();
  }

  private buildEntries(): void {
    if (!this.selectedWorkout) return;
    let filtered = this.teams;
    if (this.selectedTipo) filtered = filtered.filter(t => t.tipo === this.selectedTipo);
    if (this.selectedCategoriaId) filtered = filtered.filter(t => t.categoriaId === this.selectedCategoriaId);
    this.entries = filtered.map(t => {
      const key = `${t.id}-${this.selectedWorkout!.id}`;
      const existing = this.scoresCache.get(key);
      const valor = existing?.valor ?? 0;
      return {
        teamId: t.id,
        nome: t.nome,
        tipo: t.tipo,
        categoriaId: t.categoriaId,
        membros: `${t.membro1} & ${t.membro2}`,
        valor,
        observacao: existing?.observacao ?? '',
        timeMin: this.selectedWorkout!.scoreType === 'time' ? Math.floor(valor / 60) : undefined,
        timeSec: this.selectedWorkout!.scoreType === 'time' ? valor % 60 : undefined,
      };
    });
    this.saved = false;
  }

  onTimeChange(entry: ScoreEntry): void {
    const min = entry.timeMin ?? 0;
    const sec = entry.timeSec ?? 0;
    entry.valor = min * 60 + sec;
  }

  saveAll(): void {
    if (!this.selectedWorkout) return;
    let hasError = false;
    for (const entry of this.entries) {
      if (entry.valor > 0) {
        this.competition.saveScore({
          id: 0,
          teamId: entry.teamId,
          workoutId: this.selectedWorkout.id,
          valor: entry.valor,
          observacao: entry.observacao,
        }).subscribe({
          error: () => { hasError = true; }
        });
      }
    }
    if (!hasError) this.saved = true;
  }

  getCategoryName(id: number): string {
    return this.categories.find(c => c.id === id)?.nome || '';
  }
}
