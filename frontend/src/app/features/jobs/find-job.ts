
import {
  Component,
  OnInit,
  inject,
  ChangeDetectorRef
} from '@angular/core';

import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

import { JobService, Job } from './job';
import { Search } from '../search/search';

@Component({
  selector: 'app-find-jobs',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    Search
  ],
  templateUrl: './find-job.html',
  styleUrl: './find-job.css'
})
export class FindJobs implements OnInit {

  private jobService = inject(JobService);
  private cdr = inject(ChangeDetectorRef);
  private router = inject(Router);

  jobs: Job[] = [];

  searchKeyword = '';

  loading = false;
  message = '';
  errorMessage = '';

  currentUserRole = '';

  // FILTER JOBS BY KEYWORD
  get filteredJobs(): Job[] {
    const keyword = this.searchKeyword.trim().toLowerCase();

    if (!keyword) {
      return this.jobs;
    }

    return this.jobs.filter(job => {
      const title = String(job.title || '').toLowerCase();

      const description = String(
        job.description || ''
      ).toLowerCase();

      const category = String(
        job.category || ''
      ).toLowerCase();

      const skills = this.formatSkills(
        job.skills
      ).toLowerCase();

      return (
        title.includes(keyword) ||
        description.includes(keyword) ||
        category.includes(keyword) ||
        skills.includes(keyword)
      );
    });
  }

  // INITIALIZATION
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

  // LOAD JOBS FROM BACKEND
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

  // RECEIVE JOBS FROM SEARCH COMPONENT
  onJobsFound(foundJobs: Job[]): void {

    this.jobs = foundJobs || [];

    this.cdr.detectChanges();
  }

  // CHECK IF USER CAN APPLY
  canApply(job: Job): boolean {

    return this.currentUserRole === 'freelancer'
      && job.status?.toLowerCase() === 'open';
  }

  // APPLY FOR A JOB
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
        queryParams: {
          jobId: job.id
        }
      });

    } catch (error) {

      console.error('User parsing error:', error);

      this.router.navigate(['/login']);
    }
  }

  // FORMAT SKILLS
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
