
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

  showAccessDenied = false;
  accessDeniedMessage = '';

  // Search feature from Hadil
  searchKeyword = '';

  constructor(private router: Router) {}

  ngOnInit(): void {
    this.loadUser();
  }

  loadUser(): void {
    const savedUser = localStorage.getItem('user');

    try {
      this.currentUser = savedUser ? JSON.parse(savedUser) : null;
    } catch {
      this.currentUser = null;
    }
  }

  // Navigate to Search page
  goToSearch(): void {
    this.router.navigate(['/search'], {
      queryParams: {
        keyword: this.searchKeyword.trim() || null
      }
    });
  }

  navigateToFeature(
    event: Event,
    requiredRole: string,
    route: string
  ): void {
    event.preventDefault();

    this.loadUser();

    if (route === '/find-job' && !this.currentUser) {
      this.router.navigate(['/find-job']);
      return;
    }

    if (!this.currentUser) {
      this.accessDeniedMessage =
        'Please log in first to access the Post a Job feature.';
      this.showAccessDenied = true;
      return;
    }

    if (this.currentUser.role !== requiredRole) {
      this.accessDeniedMessage =
        requiredRole === 'client'
          ? 'Only Clients can access the Post a Job feature.'
          : 'Only Freelancers can access the Find a Job feature.';

      this.showAccessDenied = true;
      return;
    }

    this.showAccessDenied = false;
    this.router.navigate([route]);
  }

  closeAccessDenied(): void {
    this.showAccessDenied = false;
  }

  navigateToReview(event: Event, route: string): void {
    event.preventDefault();

    this.loadUser();

    if (!this.currentUser) {
      this.accessDeniedMessage =
        'Please log in first to access Reviews.';
      this.showAccessDenied = true;
      return;
    }

    this.showAccessDenied = false;
    this.router.navigate([route]);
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
