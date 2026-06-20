import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { ApiService } from './api.service';
import { Workout } from '../models/workout';
import { Team } from '../models/team';
import { Score } from '../models/score';
import { Category } from '../models/category';

export interface LeaderboardEntry {
  posicao: number;
  teamId: number;
  nome: string;
  tipo: string;
  categoriaId: number;
  membro1: string;
  membro2: string;
  totalPontos: number;
  scores: { workoutNome: string; pontos: number }[];
}

@Injectable({ providedIn: 'root' })
export class CompetitionService {

  constructor(private api: ApiService) {}

  getCategories(): Observable<Category[]> {
    return this.api.get<Category[]>('/categories');
  }

  addCategory(c: Partial<Category>): Observable<Category> {
    return this.api.post<Category>('/categories', c);
  }

  updateCategory(c: Category): Observable<void> {
    return this.api.put<void>(`/categories/${c.id}`, c);
  }

  deleteCategory(id: number): Observable<void> {
    return this.api.delete(`/categories/${id}`);
  }

  getWorkouts(): Observable<Workout[]> {
    return this.api.get<Workout[]>('/workouts');
  }

  addWorkout(w: Partial<Workout>): Observable<Workout> {
    return this.api.post<Workout>('/workouts', w);
  }

  updateWorkout(w: Workout): Observable<void> {
    return this.api.put<void>(`/workouts/${w.id}`, w);
  }

  deleteWorkout(id: number): Observable<void> {
    return this.api.delete(`/workouts/${id}`);
  }

  getTeams(): Observable<Team[]> {
    return this.api.get<Team[]>('/teams');
  }

  addTeam(t: Partial<Team>): Observable<Team> {
    return this.api.post<Team>('/teams', t);
  }

  updateTeam(t: Team): Observable<void> {
    return this.api.put<void>(`/teams/${t.id}`, t);
  }

  deleteTeam(id: number): Observable<void> {
    return this.api.delete(`/teams/${id}`);
  }

  saveScore(s: Partial<Score>): Observable<Score> {
    return this.api.post<Score>('/scores', s);
  }

  getScoresByWorkout(workoutId: number): Observable<Score[]> {
    return this.api.get<Score[]>(`/scores/workout/${workoutId}`);
  }

  getScore(teamId: number, workoutId: number): Observable<Score | undefined> {
    return this.api.get<Score>(`/scores/team/${teamId}/workout/${workoutId}`).pipe(
      map(s => s || undefined)
    );
  }

  getLeaderboard(tipo?: string, categoriaId?: number): Observable<LeaderboardEntry[]> {
    return this.api.get<LeaderboardEntry[]>('/leaderboard', { tipo, categoriaId });
  }
}
