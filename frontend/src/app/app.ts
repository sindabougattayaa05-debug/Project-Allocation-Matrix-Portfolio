import { Component, signal, OnInit, OnDestroy } from '@angular/core';
import { Router, RouterLink, RouterOutlet, NavigationEnd } from '@angular/router';
import { CommonModule } from '@angular/common';
import { filter, Subscription } from 'rxjs';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, RouterLink, CommonModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App implements OnInit, OnDestroy {

  protected readonly title = signal('frontend');

  profileData: any = {};
  skillsData: string[] = [];

  currentUser: any = null;
  showUserMenu = false;
  isAdminRoute = false;

  private routerSubscription?: Subscription;

  constructor(private router: Router) {}

  ngOnInit(): void {
    this.loadUser();

    this.routerSubscription = this.router.events
      .pipe(filter(event => event instanceof NavigationEnd))
      .subscribe((event: NavigationEnd) => {
        this.isAdminRoute = event.urlAfterRedirects.startsWith('/admin');
        this.loadUser();
      });

    this.isAdminRoute = this.router.url.startsWith('/admin');
  }

  loadUser(): void {
    const savedUser = localStorage.getItem('user');

    try {
      this.currentUser = savedUser ? JSON.parse(savedUser) : null;
    } catch {
      this.currentUser = null;
      localStorage.removeItem('user');
    }

    this.showUserMenu = false;
  }

  navigateToReview(event: Event, route: string): void {
    event.preventDefault();

    this.loadUser();

    if (!this.currentUser) {
      alert('Please log in first to access Reviews!');
      this.router.navigate(['/login']);
      return;
    }

    this.router.navigate([route]);
  }

  toggleUserMenu(): void {
    this.showUserMenu = !this.showUserMenu;
  }

  goToMyProfile(): void {
    this.showUserMenu = false;

    if (this.currentUser?.role === 'client') {
    this.router.navigate(['/client-dashboard']);
  } 
  else if (this.currentUser?.role === 'freelancer') {
    this.router.navigate(['/freelancer-dashboard']);
  }
  }

  logout(): void {
    localStorage.removeItem('user');
    this.currentUser = null;
    this.showUserMenu = false;

    this.router.navigate(['/']);

    alert('You have logged out successfully!');
  }

  onProfileChanged(data: any): void {
    this.profileData = data;
  }

  onSkillsChanged(data: string[]): void {
    this.skillsData = data;
  }

  ngOnDestroy(): void {
    this.routerSubscription?.unsubscribe();
  }
}