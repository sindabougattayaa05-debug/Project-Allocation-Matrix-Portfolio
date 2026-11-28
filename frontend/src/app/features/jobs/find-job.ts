
import { Component, OnInit, inject, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { JobService, Job } from './job';
import { Router } from '@angular/router';

@Component({
  selector: 'app-find-jobs',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './find-job.html',
  styleUrl: './find-job.css'
})
export class FindJobs implements OnInit {

  private jobService = inject(JobService);
  private cdr = inject(ChangeDetectorRef);
  private router = inject(Router);

  jobs: Job[] = [];
  loading = false;
  message = '';
  errorMessage = '';

  currentUserRole = '';

  ngOnInit(): void {

    const savedUser = localStorage.getItem('user');

    if (savedUser) {
      try {
        const user = JSON.parse(savedUser);
        this.currentUserRole = user.role;
      } catch (error) {
        console.error('User parsing error:', error);
        this.currentUserRole = '';
      }
    }

    this.loadJobs();
  }

  // Check if user can apply
  canApply(job: Job): boolean {
    return this.currentUserRole === 'freelancer'
      && job.status === 'open';
  }

  // Load jobs
  loadJobs(): void {

    this.loading = true;

    this.jobService.getJobs().subscribe({

      next: (response) => {
        this.jobs = response.data || [];
        this.loading = false;

        console.log('Jobs:', this.jobs);

        this.cdr.detectChanges();
      },

      error: (error) => {
        console.error('Error loading jobs:', error);

        this.loading = false;
        this.errorMessage = 'Impossible de charger les jobs.';

        this.cdr.detectChanges();
      }

    });
  }

  // Apply Now - Navigate to Bids with selected Job ID
  applyNow(job: Job): void {

    const savedUser = localStorage.getItem('user');

    if (!savedUser) {
      this.router.navigate(['/login']);
      return;
    }

    try {
      const user = JSON.parse(savedUser);

      if (user.role !== 'freelancer') {
        this.errorMessage = 'Only freelancers can apply for jobs.';
        return;
      }

      this.router.navigate(['/bids'], {
        queryParams: {
          jobId: job.id
        }
      });

    } catch (error) {
      console.error('User parsing error:', error);
      this.router.navigate(['/login']);
    }
  }

  // Format skills
  formatSkills(skills: string[] | string): string {

    if (Array.isArray(skills)) {
      return skills.join(', ');
    }

    if (typeof skills === 'string') {
      try {
        const parsed = JSON.parse(skills);

        if (Array.isArray(parsed)) {
          return parsed.join(', ');
        }

      } catch {
        return skills;
      }

      return skills;
    }

    return '';
  }

}
