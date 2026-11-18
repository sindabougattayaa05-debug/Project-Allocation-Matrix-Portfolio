
import { Component } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { UserService } from '../../students/services/user';

@Component({
<<<<<<< HEAD
  imports: [RouterLink],
  selector: 'app-login',
  styleUrl: './login.css',
  templateUrl: './login.html',
=======
  selector: 'app-login',
  imports: [RouterLink],
  templateUrl: './login.html',
  styleUrl: './login.css',
>>>>>>> origin/chahd-felli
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
      username: username,
      password: password
    }).subscribe({

      next: (response: any) => {

        console.log('LOGIN RESPONSE:', response);
        console.log('DATABASE ROLE:', response.user.role);
        console.log('SELECTED ROLE:', this.selectedRole);

        const user = response.user;

        // Vérifier si le rôle choisi correspond au compte
        if (user.role !== this.selectedRole) {
          alert('Incorrect account type!');
          return;
        }

        localStorage.setItem('user', JSON.stringify(user));

        alert('Login successful!');

<<<<<<< HEAD
        // Redirection selon le rôle
        // Redirection selon le rôle
        if (user.role === 'client') {
        this.router.navigate(['/client-dashboard']);
      } else {
        this.router.navigate(['/profile']);
      }

=======
        // Redirection après connexion
        this.router.navigate(['/bids']);
>>>>>>> origin/chahd-felli

      },

      error: (err) => {
        alert(err.error?.message || 'Login failed!');
      }

    });
  }
}
