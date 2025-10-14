import { Routes } from '@angular/router';

export const routes: Routes = [
  { 
    path: '', 
    loadComponent: () => import('./components/dashboard/dashboard').then(m => m.Dashboard)
  },
  { 
    path: 'users', 
    loadComponent: () => import('./components/user-list/user-list').then(m => m.UserList)
  },
  { path: '**', redirectTo: '' }
];