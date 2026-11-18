import { Component } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { UserService } from '../../students/services/user';
@Component({
  selector: 'app-register',
  standalone: true,
  imports: [FormsModule, RouterLink, CommonModule],
  templateUrl: './register.html',
  styleUrl: './register.css'
})
export class Register {
  firstname = '';
  lastname = '';
  username = '';
  password = '';
  role = '';

  errorMessage = '';
  successMessage = '';

  constructor(
    private userService: UserService,
    private router: Router
  ) {}

  register() {
    this.errorMessage = '';
    this.successMessage = '';

    if (
      !this.firstname ||
      !this.lastname ||
      !this.username ||
      !this.password ||
      !this.role
    ) {
      this.errorMessage = 'Please fill in all fields!';
      return;
    }

    const data = {
      firstname: this.firstname,
      lastname: this.lastname,
      username: this.username,
      password: this.password,
      role: this.role
    };

    this.userService.registerUser(data).subscribe({
      next: (response: any) => {
        this.successMessage = response.message;
        alert('Account created successfully!');
        this.router.navigate(['/login']);
      },
      error: (err) => {
        this.errorMessage =
          err.error?.message || 'Registration failed!';
      }
    });
  }
}
