
import { CanActivateFn, Router } from '@angular/router';
import { inject } from '@angular/core';

export const authGuard: CanActivateFn = (route, state) => {

  const router = inject(Router);

  // Récupérer l'utilisateur connecté
  const userData = localStorage.getItem('user');

  // Vérifier si l'utilisateur est connecté
  if (!userData) {
    router.navigate(['/login']);
    return false;
  }

  const user = JSON.parse(userData);

  // Récupérer le rôle autorisé pour cette page
  const expectedRole = route.data['role'];

  // Vérifier le rôle
  if (user.role === expectedRole) {
    return true;
  }

  // Rediriger vers le dashboard correspondant
  if (user.role === 'CLIENT') {
    router.navigate(['/client']);
  } else if (user.role === 'FREELANCER') {
    router.navigate(['/freelancer']);
  } else {
    router.navigate(['/login']);
  }

  return false;
};
