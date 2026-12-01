import { Component, OnInit, inject, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { JobService, Job } from './job';
import { Router } from '@angular/router';
import { Search } from '../search/search';

@Component({
  selector: 'app-find-jobs',
  standalone: true,
  imports: [CommonModule, Search],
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
        const parsedUser = JSON.parse(savedUser);
        const user = parsedUser.user || parsedUser;
        this.currentUserRole = user.role || '';
      } catch (error) {
        console.error('User parsing error:', error);
        this.currentUserRole = '';
      }
    }

    this.loadJobs();
  }

  onJobsFound(foundJobs: Job[]): void {
    this.jobs = foundJobs;
    this.cdr.detectChanges();
  }

  canApply(job: Job): boolean {
    return this.currentUserRole === 'freelancer'
      && job.status?.toLowerCase() === 'open';
  }

  loadJobs(): void {
    this.loading = true;
    this.errorMessage = '';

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

  applyNow(job: Job): void {
    const savedUser = localStorage.getItem('user');

    if (!savedUser) {
      this.router.navigate(['/login']);
      return;
    }

    try {
      const parsedUser = JSON.parse(savedUser);
      const user = parsedUser.user || parsedUser;

      if (user.role !== 'freelancer') {
        this.errorMessage = 'Only freelancers can apply for jobs.';
        this.cdr.detectChanges();
        return;
      }

      this.router.navigate(['/bids'], {
        queryParams: { jobId: job.id }
      });

    } catch (error) {
      console.error('User parsing error:', error);
      this.router.navigate(['/login']);
    }
  }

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