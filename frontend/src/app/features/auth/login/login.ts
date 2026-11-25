
import { Component } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { UserService } from '../../students/services/user';

@Component({
  selector: 'app-login',
  standalone: true,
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

  login(event: Event, username: string, password: string) {
    event.preventDefault();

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

        const user = response.user;

        if (user.role !== this.selectedRole) {
          alert('Incorrect account type!');
          return;
        }

        localStorage.setItem('user', JSON.stringify(user));

        alert('Login successful!');

        // Redirection selon le rôle
        if (user.role === 'client') {
          this.router.navigate(['/client-dashboard']);
        } else {
          this.router.navigate(['/profile']);
        }

      },

      error: (err) => {
        alert(err.error?.message || 'Login failed!');
      }

    });
  }
}
