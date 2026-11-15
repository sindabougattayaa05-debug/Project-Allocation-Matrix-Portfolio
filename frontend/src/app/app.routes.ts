import { Routes } from '@angular/router';

import { Login } from './features/auth/login/login';
import { Register } from './features/auth/register/register';
import { ProfilePage } from './features/students/pages/profile-page/profile-page';

import { Home } from './features/home/home';
import { Reviews } from './features/reviews/reviews';
import { FreelancerReviews } from './features/freelancer-reviews/freelancer-reviews';
import { Jobs } from './features/jobs/jobs';

export const routes: Routes = [
  { path: '', component: Home },
  { path: 'login', component: Login },
  { path: 'register', component: Register },
  { path: 'profile', component: ProfilePage },
  { path: 'reviews', component: Reviews },
  { path: 'freelancer-reviews', component: FreelancerReviews },
  { path: 'jobs', component: Jobs }
];