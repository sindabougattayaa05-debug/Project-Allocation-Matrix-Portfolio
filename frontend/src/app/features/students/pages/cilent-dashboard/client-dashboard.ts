
import { Component, OnInit, inject, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterLink } from '@angular/router';
import { JobService, Job } from '../../../jobs/job';

@Component({
  selector: 'app-client-dashboard',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './client-dashboard.html',
  styleUrl: './client-dashboard.css'
})
export class ClientDashboard implements OnInit {
private cdr = inject(ChangeDetectorRef);
  private jobService = inject(JobService);
  private router = inject(Router);

  currentUser: any = null;
  jobs: Job[] = [];
  loading = false;
  errorMessage = '';

  ngOnInit(): void {
    const savedUser = localStorage.getItem('user');

    if (!savedUser) {
      this.router.navigate(['/login']);
      return;
    }

    try {
      this.currentUser = JSON.parse(savedUser);

      if (this.currentUser.role !== 'client') {
        this.router.navigate(['/profile']);
        return;
      }

      this.loadMyJobs();

    } catch {
      localStorage.removeItem('user');
      this.router.navigate(['/login']);
    }
  }

        loadMyJobs(): void {
  this.loading = true;
  this.errorMessage = '';
  this.cdr.detectChanges();

  this.jobService.getMyJobs(this.currentUser.id).subscribe({
    next: (response: any) => {
      console.log('MY JOBS RESPONSE:', response);

      this.jobs = response.data || [];
      this.loading = false;

      this.cdr.detectChanges();
    },

    error: (error) => {
      console.error('Error loading my jobs:', error);

      this.errorMessage = 'Unable to load your projects.';
      this.loading = false;

      this.cdr.detectChanges();
    }
  });
}
        getSkills(skills: string[] | string): string[] {
  if (Array.isArray(skills)) {
    return skills;
  }

  try {
    const parsed = JSON.parse(skills);
    return Array.isArray(parsed) ? parsed : [skills];
  } catch {
    return skills.split(',')
      .map(s => s.trim())
      .filter(s => s.length > 0);
  }
}

  deleteJob(id: number | undefined): void {
    if (!id) return;

    const confirmation = confirm(
      'Are you sure you want to delete this project?'
    );

    if (!confirmation) return;

    this.jobService.deleteJob(id).subscribe({
      next: () => {
        this.jobs = this.jobs.filter(job => job.id !== id);
        alert('Project deleted successfully!');
      },
      error: (error) => {
        console.error(error);
        alert('Error deleting project!');
      }
    });
  }

  goToProfile(): void {
    this.router.navigate(['/profile']);
  }

  goToPostJob(): void {
    this.router.navigate(['/post-job']);
  }

  logout(): void {
    localStorage.removeItem('user');
    this.router.navigate(['/login']);
  }
}
