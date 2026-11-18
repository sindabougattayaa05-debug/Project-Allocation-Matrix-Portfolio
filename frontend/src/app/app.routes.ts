import { Routes } from '@angular/router';
import { Bids } from './features/bids/bids';

export const routes: Routes = [
  {
    path: 'bids',
    component: Bids
  },
  {
    path: '',
    redirectTo: 'bids',
    pathMatch: 'full'
  }
];