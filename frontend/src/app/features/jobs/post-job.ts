
import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { JobService, Job } from './job';

@Component({
  selector: 'app-post-job',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './post-job.html',
  styleUrl: './post-job.css'
})
export class PostJob {

  private jobService = inject(JobService);
  private fb = inject(FormBuilder);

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

  addJob(): void {

    if (this.jobForm.invalid) {
      this.jobForm.markAllAsTouched();
      return;
    }

    // Get connected user
    const savedUser = localStorage.getItem('user');

    if (!savedUser) {
      this.errorMessage = 'Please login before posting a job.';
      return;
    }

    const user = JSON.parse(savedUser);

    // Check client role
    if (user.role !== 'client') {
      this.errorMessage = 'Only clients can post jobs.';
      return;
    }

    const formValue = this.jobForm.getRawValue();

    const newJob: Job = {
      title: formValue.title!,
      description: formValue.description!,
      category: formValue.category!,
      skills: formValue.skills!
        .split(',')
        .map(s => s.trim())
        .filter(s => s.length > 0),
      budget: formValue.budget!,
      deadline: formValue.deadline!,
      postedBy: user.id
    };

    this.loading = true;
    this.message = '';
    this.errorMessage = '';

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

        this.loading = false;
      },

      error: (error) => {

        this.errorMessage =
          error.error?.errors?.join(', ') ||
          error.error?.message ||
          'Error creating job.';

        this.message = '';
        this.loading = false;
      }
    });
  }
}
