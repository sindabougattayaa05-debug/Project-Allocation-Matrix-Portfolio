
import { Component, OnInit, inject, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { JobService, Job } from './job';
import { RouterLink } from '@angular/router';

import { Router } from '@angular/router';

@Component({
  selector: 'app-find-jobs',
  standalone: true,
  imports: [CommonModule, RouterLink],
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
applyForJob(job: Job): void {
  const savedUser = localStorage.getItem('user');

  if (!savedUser) {
    this.router.navigate(['/login']);
    return;
  }

  this.router.navigate(['/bids'], {
    queryParams: { jobId: job.id }
  });
}
  ngOnInit(): void {
    // Récupérer l'utilisateur connecté
    const savedUser = localStorage.getItem('user');

    if (savedUser) {
      const user = JSON.parse(savedUser);
      this.currentUserRole = user.role;
    }

    // Charger les jobs
    this.loadJobs();
  }

  // Vérifier si l'utilisateur peut appliquer
  canApply(job: Job): boolean {
    return this.currentUserRole === 'freelancer'
      && job.status === 'open';
  }

  loadJobs(): void {
    this.loading = true;

    this.jobService.getJobs().subscribe({
      next: (response) => {
        this.jobs = response.data;
        this.loading = false;
        this.cdr.detectChanges();

        console.log('Jobs:', this.jobs);
      },
      error: (error) => {
        console.error(error);
        this.loading = false;
        this.errorMessage = 'Impossible de charger les jobs.';
        this.cdr.detectChanges();
      }
    });
  }
  openJob(): void {
  const savedUser = localStorage.getItem('user');

  if (!savedUser) {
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