import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: 'search',
    loadComponent: () =>
      import('./features/search/search').then(m => m.Search)
  },
  {
    path: '',
    redirectTo: 'search',
    pathMatch: 'full'
  }
];
