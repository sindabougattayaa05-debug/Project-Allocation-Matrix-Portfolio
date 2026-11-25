import { Routes } from '@angular/router';

import { Login } from './features/auth/login/login';
import { Register } from './features/auth/register/register';
import { ProfilePage } from './features/students/pages/profile-page/profile-page';

import { Home } from './features/home/home';
import { Reviews } from './features/reviews/reviews';
import { FreelancerReviews } from './features/freelancer-reviews/freelancer-reviews';
import { Jobs } from './features/jobs/jobs';

import { PostJob } from './features/jobs/post-job';
import { FindJobs } from './features/jobs/find-job';
import { ClientDashboard } from './features/students/pages/cilent-dashboard/client-dashboard';

export const routes: Routes = [

  {
    path: '',
    component: Home
  },

  {
    path: 'login',
    component: Login
  },

  {
    path: 'register',
    component: Register
  },

  {
    path: 'profile',
    component: ProfilePage
  },

  {
    path: 'reviews',
    component: Reviews
  },

  {
    path: 'freelancer-reviews',
    component: FreelancerReviews
  },

  {
    path: 'jobs',
    component: Jobs
  },

  {
    path: 'post-job',
    component: PostJob
  },

  {
    path: 'find-job',
    component: FindJobs
  },

  {
    path: 'client-dashboard',
    component: ClientDashboard
  },

  {
    path: 'search',
    loadComponent: () =>
      import('./features/search/search').then(m => m.Search)
  }

];