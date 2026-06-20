import { Routes } from '@angular/router';
import { authGuard } from './guards/auth.guard';
import { adminGuard } from './guards/admin.guard';

export const routes: Routes = [
  { path: '', redirectTo: 'login', pathMatch: 'full' },
  { path: 'login', loadComponent: () => import('./components/login/login').then(m => m.Login) },
  {
    path: 'admin',
    canActivate: [authGuard, adminGuard],
    children: [
      { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
      { path: 'dashboard', loadComponent: () => import('./components/admin-dashboard/admin-dashboard').then(m => m.AdminDashboard) },
      { path: 'workouts', loadComponent: () => import('./components/admin-workouts/admin-workouts').then(m => m.AdminWorkouts) },
      { path: 'competitors', loadComponent: () => import('./components/admin-competitors/admin-competitors').then(m => m.AdminCompetitors) },
      { path: 'scores', loadComponent: () => import('./components/admin-scores/admin-scores').then(m => m.AdminScores) },
      { path: 'categories', loadComponent: () => import('./components/admin-categories/admin-categories').then(m => m.AdminCategories) },
      { path: 'leaderboard', loadComponent: () => import('./components/leaderboard/leaderboard').then(m => m.Leaderboard) },
    ],
  },
  {
    path: 'leaderboard',
    canActivate: [authGuard],
    loadComponent: () => import('./components/leaderboard/leaderboard').then(m => m.Leaderboard),
  },
  { path: '**', redirectTo: 'login' },
];
