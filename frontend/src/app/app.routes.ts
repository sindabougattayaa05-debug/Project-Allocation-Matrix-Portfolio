
import { Routes } from '@angular/router';

import { Login } from './features/auth/login/login';
import { Register } from './features/auth/register/register';
import { ProfilePage } from './features/students/pages/profile-page/profile-page';
import { Bids } from './features/bids/bids';
import { Home } from './features/home/home';
import { Reviews } from './features/reviews/reviews';
import { FreelancerReviews } from './features/freelancer-reviews/freelancer-reviews';
import { Jobs } from './features/jobs/jobs';
import { PostJob } from './features/jobs/post-job';
import { FindJobs } from './features/jobs/find-job';
import { ClientDashboard } from './features/students/pages/cilent-dashboard/client-dashboard';
import { FreelancerDashboard } from './features/students/pages/freelancer-dashboard/freelancer-dashboard';

import { AdminDashboard } from './admin-dashbord/admin-dashbord';
import { AdminLayout } from './layouts/admin-layout/admin-layout';
import { AllUsers } from './features/all-users/all-users';
import { AllJobs } from './features/jobs/all-jobs/all-jobs';

export const routes: Routes = [
  { path: '', component: Home },
  { path: 'login', component: Login },
  { path: 'register', component: Register },
  { path: 'bids', component: Bids },
  { path: 'profile', component: ProfilePage },
  { path: 'reviews', component: Reviews },
  { path: 'freelancer-reviews', component: FreelancerReviews },
  { path: 'jobs', component: Jobs },
  { path: 'post-job', component: PostJob },
  { path: 'find-job', component: FindJobs },

  {
    path: 'search',
    loadComponent: () =>
      import('./features/search/search').then(m => m.Search)
  },

  { path: 'client-dashboard', component: ClientDashboard },

  {
    path: 'admin',
    component: AdminLayout,
    children: [
      { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
      { path: 'dashboard', component: AdminDashboard },
      { path: 'users', component: AllUsers },
      { path: 'jobs', component: AllJobs }
    ]
  },

  { path: 'freelancer-dashboard', component: FreelancerDashboard }
];
