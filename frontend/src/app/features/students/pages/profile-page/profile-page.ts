
import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';

import { Profile } from '../../components/profile/profile';
import { Skills } from '../../components/skills/skills';
import { Portfolio } from '../../components/portfolio/portfolio';

@Component({
  selector: 'app-profile-page',
  standalone: true,
  imports: [
    CommonModule,
    Profile,
    Skills,
    Portfolio
  ],
  templateUrl: './profile-page.html',
  styleUrl: './profile-page.css'
})
export class ProfilePage implements OnInit {

  profileData: any = {
    firstname: '',
    lastname: '',
    username: '',
    bio: ''
  };

  skillsData: string[] = [];

  constructor(
    private router: Router,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.loadProfileData();
  }

  // LOAD PROFILE DATA
  loadProfileData(): void {
    try {
      const storedUser = localStorage.getItem('user');

      if (storedUser) {
        const parsedUser = JSON.parse(storedUser);
        const user = parsedUser.user || parsedUser;

        this.profileData = {
          firstname: user.firstname || '',
          lastname: user.lastname || '',
          username: user.username || '',
          bio: user.bio || ''
        };

        this.skillsData = user.skills || [];
      }

      const savedProfile = localStorage.getItem('profileData');
      const savedSkills = localStorage.getItem('skillsData');

      if (savedProfile) {
        this.profileData = {
          ...this.profileData,
          ...JSON.parse(savedProfile)
        };
      }

      if (savedSkills) {
        this.skillsData = JSON.parse(savedSkills);
      }

    } catch (error) {
      console.error('Error loading profile:', error);
    }

    this.cdr.detectChanges();
  }

  // UPDATE PROFILE
  onProfileChanged(data: any): void {
    this.profileData = {
      ...this.profileData,
      ...data
    };

    localStorage.setItem(
      'profileData',
      JSON.stringify(this.profileData)
    );

    // Update locally stored user information
    try {
      const storedUser = localStorage.getItem('user');

      if (storedUser) {
        const parsedUser = JSON.parse(storedUser);

        if (parsedUser.user) {
          parsedUser.user = {
            ...parsedUser.user,
            ...this.profileData
          };
        } else {
          Object.assign(parsedUser, this.profileData);
        }

        localStorage.setItem('user', JSON.stringify(parsedUser));
      }
    } catch (error) {
      console.error('Error updating user data:', error);
    }

    this.cdr.detectChanges();
  }

  // UPDATE SKILLS
  onSkillsChanged(skills: string[]): void {
    this.skillsData = [...skills];

    localStorage.setItem(
      'skillsData',
      JSON.stringify(this.skillsData)
    );

    this.cdr.detectChanges();
  }

  // LOGOUT
  logout(): void {
    localStorage.removeItem('user');
    this.router.navigate(['/login']);
  }
}
