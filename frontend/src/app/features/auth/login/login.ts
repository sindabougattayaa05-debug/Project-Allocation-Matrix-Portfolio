import { Component, OnDestroy } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { UserService } from '../../../services/user';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login implements OnDestroy {

  selectedRole: string = '';
  toastMessage: string = '';
  toastType: 'success' | 'error' = 'success';
  showToast: boolean = false;
  private toastTimer: any;

  constructor(
    private userService: UserService,
    private router: Router
  ) {}

  showNotification(message: string, type: 'success' | 'error'): void {
    this.toastMessage = message;
    this.toastType = type;
    this.showToast = true;

    clearTimeout(this.toastTimer);

    this.toastTimer = setTimeout(() => {
      this.showToast = false;
    }, 3000);
  }

  closeToast(): void {
    this.showToast = false;
    clearTimeout(this.toastTimer);
  }

  login(event: Event, username: string, password: string): void {
    event.preventDefault();

    if (!this.selectedRole) {
      this.showNotification('Please choose Client or Freelancer!', 'error');
      return;
    }

    this.userService.loginUser({
      username: username,
      password: password
    }).subscribe({

      next: (response: any) => {
        console.log('LOGIN RESPONSE:', response);

        const user = response.user;

        if (!user || user.role !== this.selectedRole) {
          this.showNotification('Incorrect account type!', 'error');
          return;
        }

        localStorage.setItem('user', JSON.stringify(user));

        this.showNotification('Login successful! Welcome back.', 'success');

        setTimeout(() => {
          if (user.role === 'client') {
            this.router.navigate(['/client-dashboard']);
          } else if (user.role === 'freelancer') {
            this.router.navigate(['/freelancer-dashboard']);
          }
        }, 1000);
      },

      error: (err) => {
        this.showNotification(
          err.error?.message || 'Login failed! Please try again.',
          'error'
        );
      }

    });
  }

  ngOnDestroy(): void {
    clearTimeout(this.toastTimer);
  }
}
