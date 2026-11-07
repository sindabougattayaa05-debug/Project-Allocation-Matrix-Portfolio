import { Routes } from '@angular/router';
import { Login } from './features/auth/login/login';
import { Register } from './features/auth/register/register';
import { ProfilePage } from './features/students/pages/profile-page/profile-page';
export const routes: Routes = [
    { path: 'login', component: Login },
    { path: 'register', component: Register },
    { path: 'profile', component: ProfilePage },
    { path: '', redirectTo: 'login', pathMatch: 'full' }
];

