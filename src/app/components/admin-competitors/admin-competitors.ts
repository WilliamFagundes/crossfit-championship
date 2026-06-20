import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { NgFor, NgIf } from '@angular/common';
import { Router } from '@angular/router';
import { Team } from '../../models/team';
import { Category } from '../../models/category';
import { CompetitionService } from '../../services/competition.service';

@Component({
  selector: 'app-admin-competitors',
  standalone: true,
  imports: [FormsModule, NgFor, NgIf],
  templateUrl: './admin-competitors.html',
  styleUrls: ['./admin-competitors.css'],
})
export class AdminCompetitors implements OnInit {
  teams: Team[] = [];
  categories: Category[] = [];
  formTeam: Partial<Team> = {};
  showForm = false;
  isEditing = false;

  tipos = ['mista', 'masculina', 'feminina'];

  constructor(
    private competition: CompetitionService,
    private router: Router
  ) {}

  voltar(): void {
    this.router.navigate(['/admin/dashboard']);
  }

  ngOnInit(): void {
    this.loadData();
  }

  loadData(): void {
    console.log('[Competitors] loadData() called');
    this.competition.getTeams().subscribe({
      next: t => {
        console.log('[Competitors] teams received:', t?.length, typeof t, Array.isArray(t));
        this.teams = t;
        console.log('[Competitors] teams assigned:', this.teams?.length);
      },
      error: e => console.error('[Competitors] teams error:', e)
    });
    this.competition.getCategories().subscribe({
      next: c => {
        console.log('[Competitors] categories received:', c?.length);
        this.categories = c;
      },
      error: e => console.error('[Competitors] categories error:', e)
    });
  }

  openNewForm(): void {
    this.isEditing = false;
    this.formTeam = { nome: '', tipo: 'mista', categoriaId: this.categories[0]?.id || 0, membro1: '', membro2: '' };
    this.showForm = true;
  }

  openEditForm(t: Team): void {
    this.isEditing = true;
    this.formTeam = { ...t };
    this.showForm = true;
  }

  save(): void {
    if (!this.formTeam.nome || !this.formTeam.membro1 || !this.formTeam.membro2) return;
    const done = () => {
      this.showForm = false;
      this.formTeam = {};
      this.loadData();
    };
    if (this.isEditing) {
      this.competition.updateTeam(this.formTeam as Team).subscribe({ next: done });
    } else {
      this.competition.addTeam(this.formTeam as Partial<Team>).subscribe({ next: done });
    }
  }

  getCategoryName(categoriaId: number): string {
    return this.categories.find(c => c.id === categoriaId)?.nome || '';
  }

  cancel(): void {
    this.showForm = false;
    this.formTeam = {};
  }

  deleteTeam(id: number): void {
    if (confirm('Tem certeza que deseja excluir esta dupla?')) {
      this.competition.deleteTeam(id).subscribe({ next: () => this.loadData() });
    }
  }
}
