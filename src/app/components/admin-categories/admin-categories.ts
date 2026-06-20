import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { NgFor, NgIf } from '@angular/common';
import { Router } from '@angular/router';
import { Category } from '../../models/category';
import { CompetitionService } from '../../services/competition.service';

@Component({
  selector: 'app-admin-categories',
  standalone: true,
  imports: [FormsModule, NgFor, NgIf],
  templateUrl: './admin-categories.html',
  styleUrls: ['./admin-categories.css'],
})
export class AdminCategories implements OnInit {
  categories: Category[] = [];
  formCategory: Partial<Category> = {};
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
    this.loadCategories();
  }

  loadCategories(): void {
    this.competition.getCategories().subscribe(cats => this.categories = cats);
  }

  openNewForm(): void {
    this.isEditing = false;
    this.formCategory = { nome: '' };
    this.showForm = true;
  }

  openEditForm(c: Category): void {
    this.isEditing = true;
    this.formCategory = { ...c };
    this.showForm = true;
  }

  save(): void {
    if (!this.formCategory.nome) return;
    const done = () => {
      this.showForm = false;
      this.formCategory = {};
      this.loadCategories();
    };
    if (this.isEditing) {
      this.competition.updateCategory(this.formCategory as Category).subscribe({ next: done });
    } else {
      this.competition.addCategory(this.formCategory as Partial<Category>).subscribe({ next: done });
    }
  }

  cancel(): void {
    this.showForm = false;
    this.formCategory = {};
  }

  deleteCategory(id: number): void {
    if (confirm('Tem certeza que deseja excluir esta categoria?')) {
      this.competition.deleteCategory(id).subscribe({ next: () => this.loadCategories() });
    }
  }
}
