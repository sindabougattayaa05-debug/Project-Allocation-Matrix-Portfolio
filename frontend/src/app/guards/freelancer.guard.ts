import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';

export const freelancerGuard: CanActivateFn = () => {

  const router = inject(Router);

  const userData = localStorage.getItem('user');

  if (!userData) {
    return router.createUrlTree(['/login']);
  }

  const user = JSON.parse(userData);

  if (user.role === 'freelancer') {
    return true;
  }

  return router.createUrlTree(['/']);
};