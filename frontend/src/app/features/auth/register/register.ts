
import { Component } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { UserService } from '../../../services/user';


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

  selectedRole: 'client' | 'freelancer' | '' = '';

  errorMessage = '';
  successMessage = '';

  constructor(
    private userService: UserService,
    private router: Router
  ) {}

  register() {

    this.errorMessage = '';
    this.successMessage = '';

    // Check required fields
    if (
      !this.firstname.trim() ||
      !this.lastname.trim() ||
      !this.username.trim() ||
      !this.password ||
      !this.selectedRole
    ) {
      this.errorMessage = 'Please fill in all fields and choose a role!';
      return;
    }

    // Check password length
    if (this.password.length < 6) {
      this.errorMessage = 'Password must contain at least 6 characters!';
      return;
    }

    // Prepare user data
    const userData = {
      firstname: this.firstname.trim(),
      lastname: this.lastname.trim(),
      username: this.username.trim(),
      password: this.password,
      role: this.selectedRole,
      bio: '',
      skills: []
    };

    // Send data to backend
    this.userService.registerUser(userData).subscribe({

      next: (response: any) => {

        this.successMessage = response.message || 'Account created successfully!';

        alert('Account created successfully!');

        this.router.navigate(['/login']);
      },

      error: (err) => {

  console.log('REGISTER ERROR:', err);
  console.log('STATUS:', err.status);
  console.log('SERVER MESSAGE:', err.error?.message);

  if (err.status === 409) {
    this.errorMessage = 'This username already exists. Please choose another one!';
  }
  else if (err.status === 400) {
    this.errorMessage = err.error?.message || 'Invalid registration data!';
  }
  else {
    this.errorMessage = 'Registration failed. Please try again!';
  }

}

    });
  }
}
