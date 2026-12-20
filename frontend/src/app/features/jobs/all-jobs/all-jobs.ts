import { Component, inject,ChangeDetectorRef } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { JobService ,Job} from '../job';
import { DatePipe } from '@angular/common';

@Component({
  selector: 'app-all-jobs',
  standalone: true,
  imports: [FormsModule,DatePipe],
  templateUrl: './all-jobs.html',
  styleUrl: './all-jobs.css'
})
export class AllJobs {

  jobs: Job[] = [];

  private jobService = inject(JobService);
  private cdr = inject(ChangeDetectorRef);
  // Edit Job
  showEditForm = false;
  selectedJobId: number | null = null;

  editData: any = {
    title: '',
    description: '',
    category: '',
    skills: '',
    budget: 0,
    deadline: '',
    status: 'open'
  };

  constructor() {
    this.loadJobs();
  }

  // Load all jobs
  loadJobs() {
    this.jobService.getJobs().subscribe({
      next: (response) => {
        this.jobs = response.data || [];
        this.cdr.detectChanges();

        console.log('All jobs:', this.jobs);
        console.log('Total jobs:', this.jobs.length);
      },
      error: (error) => {
        console.error('Error loading jobs:', error);
      }
    });
  }

  // Add Job
  // Add Job
showAddForm = false;

newJob: any = {
  title: '',
  description: '',
  category: '',
  skills: '',
  budget: 0,
  deadline: '',
  status: 'open'
};
  ///
  addJob() {
    this.newJob = {
    title: '',
    description: '',
    category: '',
    skills: '',
    budget: 0,
    deadline: '',
    status: 'open'
  };

  this.showAddForm = true;
  }

  // Edit Job
  editJob(job: Job) {
    this.selectedJobId = job.id!;

    this.editData = {
      title: job.title,
      description: job.description,
      category: job.category,
      skills: Array.isArray(job.skills)
        ? job.skills.join(', ')
        : job.skills,
      budget: job.budget,
      deadline: job.deadline?.substring(0, 10),
      status: job.status
    };

    this.showEditForm = true;
  }
  saveNewJob() {
  const jobData = {
    ...this.newJob,
    skills: typeof this.newJob.skills === 'string'
      ? this.newJob.skills
          .split(',')
          .map((skill: string) => skill.trim())
          .filter((skill: string) => skill !== '')
      : this.newJob.skills
  };

  this.jobService.createJob(jobData).subscribe({
    next: (response) => {
      alert('Job created successfully!');

      this.showAddForm = false;

      // Add the new job directly to the list
      if (response.data) {
        this.jobs.unshift(response.data);
      } else {
        this.loadJobs();
      }
    },
    error: (error) => {
      console.error('Error creating job:', error);
      alert(error.error?.message || 'Error creating job');
    }
  });
}
cancelAdd() {
  this.showAddForm = false;
}
  // Save Edit
  saveEdit() {
    if (this.selectedJobId === null) {
      return;
    }

    const updatedJob = {
      ...this.editData,
      skills: typeof this.editData.skills === 'string'
        ? this.editData.skills.split(',').map((skill: string) => skill.trim()).filter((skill: string) => skill !== '')
        : this.editData.skills
    };

    this.jobService.updateJob(this.selectedJobId, updatedJob).subscribe({
      next: () => {
        alert('Job updated successfully!');
        this.showEditForm = false;
        this.loadJobs();
      },
      error: (error) => {
        console.error('Error updating job:', error);
        alert(error.error?.message || 'Error updating job');
      }
    });
  }

  // Cancel Edit
  cancelEdit() {
    this.showEditForm = false;
  }

  // Delete Job
  deleteJob(job: Job) {
    const confirmDelete = confirm(
      `Are you sure you want to delete "${job.title}"?`
    );

    if (!confirmDelete || job.id === undefined) {
      return;
    }

    this.jobService.deleteJob(job.id).subscribe({
      next: () => {
        alert('Job deleted successfully!');
        this.jobs = this.jobs.filter(j => j.id !== job.id);
      },
      error: (error) => {
        console.error('Error deleting job:', error);
        alert(error.error?.message || 'Error deleting job');
      }
    });
  }
}