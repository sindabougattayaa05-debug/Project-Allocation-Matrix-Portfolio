
import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { JobService, Job } from './job';

@Component({
  selector: 'app-jobs',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './jobs.html',
  styleUrl: './jobs.css'
})
export class Jobs implements OnInit {
  private jobService = inject(JobService);
  private fb = inject(FormBuilder);

  jobs: Job[] = [];
  loading = false;
  message = '';
  errorMessage = '';

  jobForm = this.fb.group({
    title: ['', [Validators.required, Validators.minLength(3)]],
    description: ['', [Validators.required, Validators.minLength(10)]],
    category: ['Other', Validators.required],
    skills: ['', Validators.required],
    budget: [null as number | null, [Validators.required, Validators.min(0.01)]],
    deadline: ['', Validators.required]
  });

  ngOnInit(): void {
    this.loadJobs();
  }

  loadJobs(): void {
    this.loading = true;
    this.jobService.getJobs().subscribe({
      next: (response) => {
        console.log(response);
        this.jobs = response.data;
        this.loading = false;
      },
      error: () => {
        this.errorMessage = 'Impossible de charger les jobs.';
        this.loading = false;
      }
    });
  }

  addJob(): void {
    if (this.jobForm.invalid) {
      this.jobForm.markAllAsTouched();
      return;
    }

    const formValue = this.jobForm.getRawValue();

    const newJob: Job = {
      title: formValue.title!,
      description: formValue.description!,
      category: formValue.category!,
      skills: formValue.skills!.split(',').map(s => s.trim()).filter(s => s.length > 0),
      budget: formValue.budget!,
      deadline: formValue.deadline!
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