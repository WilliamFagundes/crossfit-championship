import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { NgFor, NgIf, DatePipe } from '@angular/common';
import { Router } from '@angular/router';
import { Workout } from '../../models/workout';
import { CompetitionService } from '../../services/competition.service';

@Component({
  selector: 'app-admin-workouts',
  standalone: true,
  imports: [FormsModule, NgFor, NgIf, DatePipe],
  templateUrl: './admin-workouts.html',
  styleUrls: ['./admin-workouts.css'],
})
export class AdminWorkouts implements OnInit {
  workouts: Workout[] = [];
  formWorkout: Partial<Workout> = {};
  showForm = false;
  isEditing = false;

  constructor(
    private competition: CompetitionService,
    private router: Router
  ) {}

  voltar(): void {
    this.router.navigate(['/admin/dashboard']);
  }

  ngOnInit(): void {
    this.loadWorkouts();
  }

  loadWorkouts(): void {
    this.competition.getWorkouts().subscribe(w => this.workouts = w);
  }

  openNewForm(): void {
    this.isEditing = false;
    this.formWorkout = { nome: '', descricao: '', tipo: 'AMRAP', data: '', scoreType: 'reps' };
    this.showForm = true;
  }

  openEditForm(w: Workout): void {
    this.isEditing = true;
    this.formWorkout = { ...w };
    this.showForm = true;
  }

  save(): void {
    if (!this.formWorkout.nome || !this.formWorkout.data) return;
    const done = () => {
      this.showForm = false;
      this.formWorkout = {};
      this.loadWorkouts();
    };
    if (this.isEditing) {
      this.competition.updateWorkout(this.formWorkout as Workout).subscribe({ next: done });
    } else {
      this.competition.addWorkout(this.formWorkout as Partial<Workout>).subscribe({ next: done });
    }
  }

  cancel(): void {
    this.showForm = false;
    this.formWorkout = {};
  }

  deleteWorkout(id: number): void {
    if (confirm('Tem certeza que deseja excluir esta prova?')) {
      this.competition.deleteWorkout(id).subscribe({ next: () => this.loadWorkouts() });
    }
  }

  getScoreTypeLabel(tipo: string): string {
    const labels: Record<string, string> = { reps: 'Repetições', time: 'Tempo (seg)', weight: 'Peso (kg)' };
    return labels[tipo] || tipo;
  }
}
