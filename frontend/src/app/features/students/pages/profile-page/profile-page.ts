
import { Component, OnInit , ChangeDetectorRef} from '@angular/core';
import { Profile } from '../../components/profile/profile';
import { Skills } from '../../components/skills/skills';
import { Portfolio } from '../../components/portfolio/portfolio';

import { Router } from '@angular/router';
import { RouterLink } from '@angular/router';
import { UserService } from '../../../../services/user';
@Component({
  imports: [Profile, Skills, Portfolio, RouterLink],
  selector: 'app-profile-page',
  styleUrl: './profile-page.css',
  templateUrl: './profile-page.html',
})
export class ProfilePage implements OnInit {

  profileData: any = {};
  skillsData: string[] = [];

  constructor(
    private userService: UserService,
    private cdr: ChangeDetectorRef,
    private router: Router
  ) {}

  ngOnInit() {
    const savedUser = localStorage.getItem('user');

    console.log('Saved user:', savedUser);

    if (savedUser) {
      const user = JSON.parse(savedUser);

      console.log('User ID:', user.id);

      this.userService.getUserById(user.id).subscribe({
        next: (response: any) => {
          console.log('User from database:', response);

          const userData = response.user || response;

          this.profileData = userData;
          this.skillsData = userData.skills || [];
          this.cdr.detectChanges();

           console.log('AFTER DATABASE LOAD:', this.profileData.firstname);
           console.log('PROFILE DATA:', this.profileData);
        },
        error: (err) => {
          console.log('Error loading profile:', err);
        }
      });
    }
  }

  onProfileChanged(data: any) {
    this.profileData = data;

    const savedUser = localStorage.getItem('user');

    if (savedUser) {
      const user = JSON.parse(savedUser);

      this.userService.updateUser(user.id, data).subscribe({
        next: (response: any) => {
          alert('Profile updated successfully!');
        },
        error: (err) => {
          console.log(err);
          alert('Error updating profile!');
        }
      });
    }
  }
  onSkillsChanged(data: string[]) {
    this.skillsData = [...data];
    
    const savedUser = localStorage.getItem('user');
    if (savedUser) {
      const user = JSON.parse(savedUser);
      this.userService.updateUser(user.id, { skills: data }).subscribe({
        next: (response: any) => {
          console.log('Skills saved successfully!');
        },
      error: (err) => {
        console.log('Error saving skills:', err);
        alert('Error saving skills!');
      }
     });
    }
  }
  
  logout() {
    localStorage.removeItem('user');
    this.router.navigate(['/login']);
  }
}
