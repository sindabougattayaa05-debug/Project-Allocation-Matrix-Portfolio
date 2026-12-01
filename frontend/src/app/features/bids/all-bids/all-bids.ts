
import {
  Component,
  OnInit,
  inject,
  ChangeDetectorRef
} from '@angular/core';

import { CommonModule } from '@angular/common';
import { BidsApi, Bid } from '../bids-api';
import { JobService, Job } from '../../jobs/job';

@Component({
  selector: 'app-all-bids',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './all-bids.html',
  styleUrl: './all-bids.css'
})
export class AllBids implements OnInit {

  private bidsApi = inject(BidsApi);
  private jobService = inject(JobService);
  private cdr = inject(ChangeDetectorRef);

  bids: Bid[] = [];
  jobs: Job[] = [];

  currentUserRole = '';

  loading = false;
  errorMessage = '';
  successMessage = '';

  ngOnInit(): void {
    this.loadUserRole();
    this.loadJobs();
    this.loadBids();
  }

  // GET CURRENT USER ROLE
  loadUserRole(): void {
    try {
      const storedUser = localStorage.getItem('user');

      if (storedUser) {
        const user = JSON.parse(storedUser);
        this.currentUserRole = (
          user.role || user.user?.role || ''
        ).toLowerCase();
      } else {
        this.currentUserRole = (
          localStorage.getItem('role') || ''
        ).toLowerCase();
      }
    } catch (error) {
      console.error('Error reading user role:', error);
      this.currentUserRole = '';
    }
  }

  isClient(): boolean {
    return this.currentUserRole === 'client';
  }

  isFreelancer(): boolean {
    return this.currentUserRole === 'freelancer';
  }

  // LOAD ALL JOBS
  loadJobs(): void {
    this.jobService.getJobs().subscribe({
      next: (response: any) => {
        this.jobs = response.data || [];
        this.cdr.detectChanges();
      },
      error: (error) => {
        console.error('Error loading jobs:', error);
      }
    });
  }

  // GET JOB RELATED TO BID
  getJob(bid: Bid): Job | undefined {
    return this.jobs.find(
      job => String(job.id) === String(bid.jobId)
    );
  }

  // COUNT BIDS BY STATUS
  countByStatus(status: Bid['status']): number {
    return this.bids.filter(
      bid => bid.status === status
    ).length;
  }

  // LOAD ALL BIDS
  loadBids(): void {
    this.loading = true;
    this.errorMessage = '';

    this.bidsApi.getAllBids().subscribe({
      next: (response) => {
        this.bids = response.data || [];
        this.loading = false;
        this.cdr.detectChanges();
      },
      error: (error) => {
        console.error('Error loading bids:', error);
        this.errorMessage = 'Unable to load bids.';
        this.loading = false;
        this.cdr.detectChanges();
      }
    });
  }

  // UPDATE BID STATUS - CLIENT ONLY
  updateStatus(
    bid: Bid,
    status: 'ACCEPTED' | 'REJECTED' | 'COMPLETED'
  ): void {

    if (!this.isClient()) {
      return;
    }

    this.bidsApi.updateBidStatus(bid.id, status).subscribe({
      next: () => {
        this.successMessage = 'Bid status updated successfully!';
        this.loadBids();
      },
      error: (error) => {
        console.error('Error updating bid:', error);
        this.errorMessage =
          error.error?.message || 'Unable to update bid.';
      }
    });
  }

  // DELETE BID - FREELANCER ONLY
  deleteBid(id: string): void {

    if (!this.isFreelancer()) {
      return;
    }

    if (!confirm('Are you sure you want to delete this bid?')) {
      return;
    }

    this.bidsApi.deleteBid(id).subscribe({
      next: () => {
        this.successMessage = 'Bid deleted successfully!';
        this.loadBids();
      },
      error: (error) => {
        console.error('Error deleting bid:', error);
        this.errorMessage = 'Unable to delete bid.';
      }
    });
  }
}
