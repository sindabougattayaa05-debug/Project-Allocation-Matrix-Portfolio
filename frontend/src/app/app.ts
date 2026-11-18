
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

  private routerSubscription?: Subscription;

  constructor(private router: Router) {}

  ngOnInit(): void {
    this.loadUser();

    this.routerSubscription = this.router.events
      .pipe(filter(event => event instanceof NavigationEnd))
      .subscribe(() => {
        this.loadUser();
      });
  }

  loadUser(): void {
    const savedUser = localStorage.getItem('user');

    try {
      this.currentUser = savedUser ? JSON.parse(savedUser) : null;
    } catch (error) {
      this.currentUser = null;
      localStorage.removeItem('user');
    }
  }

  logout(): void {
    localStorage.removeItem('user');
    this.currentUser = null;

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
