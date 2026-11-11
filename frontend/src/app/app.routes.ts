import { Routes } from '@angular/router';
import { Jobs } from './features/jobs/jobs';

export const routes: Routes = [
  { path: '', redirectTo: 'jobs', pathMatch: 'full' },
  { path: 'jobs', component: Jobs },
  { path: '**', redirectTo: 'jobs' }
];
