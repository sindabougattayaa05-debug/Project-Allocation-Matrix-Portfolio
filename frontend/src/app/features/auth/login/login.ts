import { Component } from '@angular/core';
import { Router , RouterLink} from '@angular/router';
import { UserService } from '../../students/services/user';

@Component({
  imports: [RouterLink],
  selector: 'app-login',
  styleUrl: './login.css',
  templateUrl: './login.html',
})
export class Login {

  constructor(
    private userService: UserService,
    private router: Router
  ) {}

  login(event: Event, username: string, password: string) {
    event.preventDefault();

    this.userService.loginUser({
      username: username,
      password: password
    }).subscribe({
      next: (response: any) => {
        localStorage.setItem('user', JSON.stringify(response.user));

        alert('Login successful!');
        this.router.navigate(['/profile']);
      },
      error: (err) => {
        alert(err.error?.message || 'Login failed!');
      }
    });
  }
}