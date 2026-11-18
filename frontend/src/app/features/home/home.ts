
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterLink } from '@angular/router';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './home.html',
  styleUrl: './home.css'
})
export class Home implements OnInit {

  currentUser: any = null;

  constructor(private router: Router) {}

  ngOnInit(): void {
    this.loadUser();
  }

  loadUser(): void {
    const savedUser = localStorage.getItem('user');

    if (savedUser) {
      this.currentUser = JSON.parse(savedUser);
    }
  }

  logout(): void {
    localStorage.removeItem('user');
    this.currentUser = null;
    this.router.navigate(['/']);
    alert('You have logged out successfully!');
  }

  categories = [
    {
      icon: '🎨',
      name: 'Graphic Design',
      jobs: 'Creative projects'
    },
    {
      icon: '💻',
      name: 'Programming',
      jobs: 'Web & Software'
    },
    {
      icon: '📚',
      name: 'Tutoring',
      jobs: 'Share your knowledge'
    },
    {
      icon: '✍️',
      name: 'Writing',
      jobs: 'Content & Articles'
    },
    {
      icon: '🌍',
      name: 'Translation',
      jobs: 'Multiple languages'
    },
    {
      icon: '📱',
      name: 'Social Media',
      jobs: 'Digital marketing'
    }
  ];

  steps = [
    {
      number: '01',
      title: 'Create an Account',
      description: 'Join our student community and build your profile.'
    },
    {
      number: '02',
      title: 'Find or Post a Job',
      description: 'Discover opportunities or publish your own small job.'
    },
    {
      number: '03',
      title: 'Receive Bids',
      description: 'Connect with students and choose the best offer.'
    },
    {
      number: '04',
      title: 'Complete & Review',
      description: 'Finish the work and share your experience.'
    }
  ];

  goHome(): void {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  }
}
