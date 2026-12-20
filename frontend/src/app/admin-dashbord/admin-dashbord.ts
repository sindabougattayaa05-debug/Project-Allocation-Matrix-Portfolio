import { Component, inject, OnInit, signal } from '@angular/core';
import { UserService } from '../services/user';
import { BidsApi } from '../features/bids/bids-api';
import { JobService } from '../features/jobs/job';

@Component({
  selector: 'app-admin-dashboard',
  standalone: true,
  templateUrl: './admin-dashbord.html',
  styleUrl: './admin-dashbord.css'
})
export class AdminDashboard implements OnInit {

  users: any[] = [];
  jobs: any[] = [];
  bids: any[] = [];

  totalusers = signal<number>(0);
  totaljobs = signal<number>(0);
  totalbids = signal<number>(0);
  activejobs = signal<number>(0);

  private userservice = inject(UserService);
  private jobService = inject(JobService);
  private bidsService = inject(BidsApi);

  ngOnInit(): void {
    this.loadUsers();
    this.loadJobs();
    this.loadBids();
  }

  // Get Users
  loadUsers(): void {
    this.userservice.getUsers().subscribe({
      next: (data) => {
        this.users = Array.isArray(data) ? data : data?.data ?? [];

        this.totalusers.set(this.users.length);

        console.log('Total users:', this.totalusers());
      },
      error: (error) => {
        console.error('Error loading users:', error);
      }
    });
  }

  // Get Jobs
  loadJobs(): void {
    this.jobService.getJobs().subscribe({
      next: (data) => {
        this.jobs = Array.isArray(data) ? data : data?.data ?? [];

        this.totaljobs.set(this.jobs.length);

        this.activejobs.set(
          this.jobs.filter(job => job.status === 'open').length
        );

        console.log('Total jobs:', this.totaljobs());
      },
      error: (error) => {
        console.error('Error loading jobs:', error);
      }
    });
  }

  // Get Bids
  loadBids(): void {
    this.bidsService.getAllBids().subscribe({
      next: (data) => {
        this.bids = Array.isArray(data) ? data : data?.data ?? [];

        this.totalbids.set(this.bids.length);

        console.log('Total bids:', this.totalbids());
      },
      error: (error) => {
        console.error('Error loading bids:', error);
      }
    });
  }

  // Recent Users
  get recentUsers(): any[] {
    return [...this.users].reverse().slice(0, 3);
  }

  // Recent Jobs
  get recentJobs(): any[] {
    return [...this.jobs].reverse().slice(0, 3);
  }

  today = new Date().toLocaleDateString('en-US', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });
}