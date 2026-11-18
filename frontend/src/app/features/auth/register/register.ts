
import { Component } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { UserService } from '../../students/services/user';

@Component({
  imports: [RouterLink],
  selector: 'app-register',
  styleUrl: './register.css',
  templateUrl: './register.html',
})
export class Register {

  selectedRole: string = '';

  constructor(
    private userService: UserService,
    private router: Router
  ) {}

  register(
    event: Event,
    firstname: string,
    lastname: string,
    username: string,
    password: string
  ) {
    event.preventDefault();

    if (!this.selectedRole) {
      alert('Please choose Client or Freelancer!');
      return;
    }

    const userData = {
      firstname,
      lastname,
      username,
      password,
      role: this.selectedRole,
      bio: '',
      skills: []
    };

    this.userService.registerUser(userData).subscribe({
      next: (response: any) => {
        alert('Account created successfully!');
        this.router.navigate(['/login']);
      },
      error: (err) => {
        console.log('REGISTER ERROR:', err);
        alert(err.error?.message || 'Registration failed!');
      }
    });
  }
}
