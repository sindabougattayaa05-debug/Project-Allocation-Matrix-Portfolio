
import { Component } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { UserService } from '../../students/services/user';

@Component({
  selector: 'app-login',
  imports: [RouterLink],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {

  selectedRole: string = '';

  constructor(
    private userService: UserService,
    private router: Router
  ) {}

  login(
    event: Event,
    username: string,
    password: string
  ) {
    event.preventDefault();

    // Vérifier le choix du rôle
    if (!this.selectedRole) {
      alert('Please choose Client or Freelancer!');
      return;
    }

    this.userService.loginUser({
      username: username.trim(),
      password: password
    }).subscribe({

      next: (response: any) => {

        console.log('LOGIN RESPONSE:', response);

        // Vérifier la réponse du serveur
        if (!response || !response.user || !response.token) {
          alert('Invalid server response!');
          return;
        }

        const user = response.user;

        console.log('DATABASE ROLE:', user.role);
        console.log('SELECTED ROLE:', this.selectedRole);

        // Vérifier si le rôle choisi correspond au compte
        if (user.role !== this.selectedRole) {
          alert('Incorrect account type!');
          return;
        }

        // Sauvegarder le token et les informations utilisateur
        localStorage.setItem('token', response.token);
        localStorage.setItem('user', JSON.stringify(user));

        alert('Login successful!');

        // Redirection après connexion
        this.router.navigate(['/bids']);

      },

      error: (err) => {
        console.error('LOGIN ERROR:', err);

        alert(
          err.error?.message || 'Login failed!'
        );
      }

    });
  }
}
