
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  ReactiveFormsModule,
  FormBuilder,
  Validators,
  FormGroup
} from '@angular/forms';
import { RouterModule } from '@angular/router';

import { Job, JobService } from './job';

@Component({
  selector: 'app-jobs',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    RouterModule
  ],
  templateUrl: './jobs.html',
  styleUrl: './jobs.css'
})
export class Jobs implements OnInit {

  jobs: Job[] = [];

  loading = false;
  message = '';
  errorMessage = '';

  currentUserRole = '';

  // Favorites
  favoriteIds: number[] = this.loadFavorites();
  showFavoritesOnly = false;

  jobForm: FormGroup;

  constructor(
    private fb: FormBuilder,
    private jobService: JobService
  ) {
    this.jobForm = this.fb.group({
      title: ['', [Validators.required, Validators.minLength(3)]],
      description: ['', [Validators.required, Validators.minLength(10)]],
      category: ['Other', Validators.required],
      skills: ['', Validators.required],
      budget: [
        null as number | null,
        [Validators.required, Validators.min(0.01)]
      ],
      deadline: ['', Validators.required]
    });
  }

  ngOnInit(): void {
    this.loadUserRole();
    this.loadJobs();
  }

  // User role
  loadUserRole(): void {
    const savedUser = localStorage.getItem('user');

    if (!savedUser) {
      this.currentUserRole = '';
      return;
    }

    try {
      const parsedUser = JSON.parse(savedUser);
      const user =
        parsedUser.user ||
        parsedUser.data?.user ||
        parsedUser.data ||
        parsedUser;

      this.currentUserRole = String(user.role || '').toLowerCase();

    } catch (error) {
      console.error('User parsing error:', error);
      this.currentUserRole = '';
    }
  }

  isClient(): boolean {
    return this.currentUserRole === 'client';
  }

  // Favorites
  loadFavorites(): number[] {
    try {
      const saved = localStorage.getItem('favoriteJobs');
      const parsed = saved ? JSON.parse(saved) : [];

      if (!Array.isArray(parsed)) return [];

      return parsed.filter(
        (id): id is number =>
          typeof id === 'number' && Number.isInteger(id)
      );
    } catch {
      return [];
    }
  }

  saveFavorites(): void {
    try {
      localStorage.setItem(
        'favoriteJobs',
        JSON.stringify(this.favoriteIds)
      );
    } catch (error) {
      console.error('Error saving favorites:', error);
    }
  }

  isFavorite(id: number | undefined): boolean {
    return id !== undefined && this.favoriteIds.includes(id);
  }

  toggleFavorite(id: number | undefined): void {
    if (id === undefined) return;

    if (this.isFavorite(id)) {
      this.favoriteIds = this.favoriteIds.filter(
        favoriteId => favoriteId !== id
      );
    } else {
      this.favoriteIds = [...this.favoriteIds, id];
    }

    this.saveFavorites();
  }

  get filteredJobs(): Job[] {
    if (!this.showFavoritesOnly) {
      return this.jobs;
    }

    return this.jobs.filter(
      job => job.id !== undefined && this.favoriteIds.includes(job.id)
    );
  }

  // Load jobs
  loadJobs(): void {
    this.loading = true;

    this.jobService.getJobs().subscribe({
      next: (response) => {
        this.jobs = response.data;
        this.loading = false;
      },
      error: () => {
        this.errorMessage = 'Impossible de charger les jobs.';
        this.loading = false;
      }
    });
  }

  // Create job
  addJob(): void {
    if (this.jobForm.invalid) {
      this.jobForm.markAllAsTouched();
      return;
    }

    const formValue = this.jobForm.getRawValue();

    const newJob: Job = {
      title: formValue.title,
      description: formValue.description,
      category: formValue.category,
      skills: formValue.skills
        .split(',')
        .map((s: string) => s.trim())
        .filter((s: string) => s.length > 0),
      budget: formValue.budget,
      deadline: formValue.deadline
    };

    this.jobService.createJob(newJob).subscribe({
      next: () => {
        this.message = 'Job created successfully!';
        this.errorMessage = '';

        this.jobForm.reset({
          title: '',
          description: '',
          category: 'Other',
          skills: '',
          budget: null,
          deadline: ''
        });

        this.loadJobs();
      },
      error: (error) => {
        this.errorMessage =
          error.error?.errors?.join(', ') ||
          error.error?.message ||
          'Error creating job.';

        this.message = '';
      }
    });
  }

  // Delete job
  deleteJob(id: number): void {
    if (!this.isClient()) return;

    if (!confirm('Do you really want to delete this job?')) return;

    this.jobService.deleteJob(id).subscribe({
      next: () => {
        this.message = 'Job deleted successfully!';
        this.errorMessage = '';

        this.favoriteIds = this.favoriteIds.filter(
          favoriteId => favoriteId !== id
        );

        this.saveFavorites();
        this.loadJobs();
      },
      error: () => {
        this.errorMessage = 'Error deleting job.';
      }
    });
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

