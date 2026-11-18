
import { Component, OnInit, inject , ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { JobService, Job } from './job';
import { RouterLink } from '@angular/router';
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

  jobs: Job[] = [];
  loading = false;
  message = '';
  errorMessage = '';

ngOnInit(): void {
  this.loadJobs();
}

loadJobs(): void {
  this.loading = true;

  this.jobService.getJobs().subscribe({
    next: (response) => {
      this.jobs = response.data;
      this.loading = false;
      this.cdr.detectChanges();

      console.log('Jobs:', this.jobs);
      console.log('Loading:', this.loading);
    },
    error: (error) => {
      console.log(error);
      this.loading = false;
      this.errorMessage = 'Impossible de charger les jobs.';
      this.cdr.detectChanges();
    }
  });
}
  deleteJob(id: number): void {
    if (!confirm('Do you really want to delete this job?')) return;

    this.jobService.deleteJob(id).subscribe({
      next: () => {
        this.message = 'Job deleted successfully!';
        this.errorMessage = '';
        this.loadJobs();
      },
      error: () => {
        this.errorMessage = 'Error deleting job.';
      }
    });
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
