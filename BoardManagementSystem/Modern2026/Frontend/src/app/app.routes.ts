import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: '', redirectTo: '/meetings', pathMatch: 'full' },
  { path: 'meetings', loadComponent: () => import('./pages/meetings.component').then(m => m.MeetingsComponent) },
  { path: 'policies', loadComponent: () => import('./pages/policies.component').then(m => m.PoliciesComponent) },
  { path: 'board-members', loadComponent: () => import('./pages/other-pages.component').then(m => m.BoardMembersComponent) },
  { path: 'planning', loadComponent: () => import('./pages/other-pages.component').then(m => m.PlanningComponent) },
  { path: 'evaluation', loadComponent: () => import('./pages/other-pages.component').then(m => m.EvaluationComponent) },
  { path: 'communications', loadComponent: () => import('./pages/other-pages.component').then(m => m.CommunicationsComponent) },
  { path: 'documents', loadComponent: () => import('./pages/other-pages.component').then(m => m.DocumentsComponent) }
];
