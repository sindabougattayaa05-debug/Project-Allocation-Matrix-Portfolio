
import { Routes } from '@angular/router';
import { Bids } from './features/bids/bids';
import { Login } from './features/auth/login/login';
import { Register } from './features/auth/register/register';
export const routes: Routes = [
  {
    path: 'login',
    component: Login
  },
  { path: 'register', component: Register },
  {
    path: 'bids',
    component: Bids
  },
  {
    path: '',
    redirectTo: 'login',
    pathMatch: 'full'
  }
];
