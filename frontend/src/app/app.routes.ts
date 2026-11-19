
import { Routes } from '@angular/router';

import { Bids } from './features/bids/bids';
import { Login } from './features/auth/login/login';
import { Register } from './features/auth/register/register';

import { ClientDashboard } from './features/client/client-dashboard/client-dashboard';
import { FreelancerDashboard } from './features/freelancer/freelancer-dashboard/freelancer-dashboard';

import { authGuard } from './features/auth/auth-guard';

export const routes: Routes = [
  {
    path: 'login',
    component: Login
  },
  {
    path: 'register',
    component: Register
  },
  {
    path: 'client',
    component: ClientDashboard,
    canActivate: [authGuard],
    data: { role: 'CLIENT' }
  },
  {
    path: 'freelancer',
    component: FreelancerDashboard,
    canActivate: [authGuard],
    data: { role: 'FREELANCER' }
  },
  {
    path: 'bids',
    component: Bids
  },
  {
    path: '',
    redirectTo: 'login',
    pathMatch: 'full'
  },
  {
    path: '**',
    redirectTo: 'login'
  }
];

