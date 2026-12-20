
import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { finalize } from 'rxjs';

import { BidsApi, Bid } from './bids-api';
import { JobService, Job } from '../jobs/job';

@Component({
  selector: 'app-bids',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './bids.html',
  styleUrl: './bids.css'
})
export class Bids implements OnInit {

  bids: Bid[] = [];
  jobs: Job[] = [];

  errorMessage = '';
  successMessage = '';

  currentUserRole = '';
  selectedJobId: string | null = null;

  isSubmitting = false;
  updatingBidId: string | null = null;
  deletingBidId: string | null = null;

  newBid = {
    jobId: '',
    message: '',
    price: 0
  };

  constructor(
    private bidsApi: BidsApi,
    private jobService: JobService,
    private cdr: ChangeDetectorRef,
    private route: ActivatedRoute
  ) {}

  ngOnInit(): void {
    this.loadUserRole();

    this.route.queryParamMap.subscribe(params => {
      this.selectedJobId = params.get('jobId');

      if (this.selectedJobId) {
        this.newBid.jobId = this.selectedJobId;
      }

      this.loadBids();
    });

    this.loadJobs();
  }

  // LOAD USER ROLE
  loadUserRole(): void {
    try {
      const storedUser = localStorage.getItem('user');

      if (!storedUser) {
        this.currentUserRole = '';
        return;
      }

      const parsedUser = JSON.parse(storedUser);
      const user = parsedUser.user || parsedUser;

      this.currentUserRole = (user.role || '').toLowerCase();

    } catch (error) {
      console.error('User parsing error:', error);
      this.currentUserRole = '';
    }
  }

  // CHECK USER ROLE
  isClient(): boolean {
    return this.currentUserRole === 'client';
  }

  isFreelancer(): boolean {
    return this.currentUserRole === 'freelancer';
  }

  // LOAD ALL BIDS
  loadBids(): void {
    this.bidsApi.getAllBids().subscribe({
      next: (response) => {
        const allBids = response.data || [];

        this.bids = this.selectedJobId
          ? allBids.filter(
              bid => String(bid.jobId) === String(this.selectedJobId)
            )
          : allBids;

        this.cdr.detectChanges();
      },
      error: (error) => {
        console.error('Error loading bids:', error);
        this.errorMessage = 'Unable to load bids.';
        this.cdr.detectChanges();
      }
    });
  }

  // LOAD ALL JOBS
  loadJobs(): void {
    this.jobService.getJobs().subscribe({
      next: (response) => {
        this.jobs = response.data || [];
        this.cdr.detectChanges();
      },
      error: (error) => {
        console.error('Error loading jobs:', error);
        this.errorMessage = 'Unable to load jobs.';
        this.cdr.detectChanges();
      }
    });
  }

  // ADD NEW BID - FREELANCER ONLY
  addBid(): void {
    this.errorMessage = '';
    this.successMessage = '';

    if (!this.isFreelancer()) {
      this.errorMessage = 'Only freelancers can add bids.';
      return;
    }

    if (this.isSubmitting) return;

    if (!this.newBid.jobId) {
      this.errorMessage = 'Please select a job.';
      return;
    }

    if (!this.newBid.message.trim()) {
      this.errorMessage = 'Please enter a message.';
      return;
    }

    const numericPrice = Number(this.newBid.price);

    if (!Number.isFinite(numericPrice) || numericPrice <= 0) {
      this.errorMessage = 'Please enter a valid price.';
      return;
    }

    let user: any;

    try {
      const storedUser = localStorage.getItem('user');

      if (!storedUser) {
        this.errorMessage = 'Please login first.';
        return;
      }

      const parsedUser = JSON.parse(storedUser);
      user = parsedUser.user || parsedUser;

    } catch (error) {
      console.error('User parsing error:', error);
      this.errorMessage = 'Invalid user information. Please login again.';
      return;
    }

    if (!user || !user.id) {
      this.errorMessage = 'User ID not found. Please login again.';
      return;
    }

    const bidData = {
      jobId: String(this.newBid.jobId),
      studentId: String(user.id),
      message: this.newBid.message.trim(),
      price: numericPrice
    };

    this.isSubmitting = true;

    this.bidsApi.createBid(bidData)
      .pipe(
        finalize(() => {
          this.isSubmitting = false;
          this.cdr.detectChanges();
        })
      )
      .subscribe({
        next: (response) => {
          this.successMessage =
            response.message || 'Bid added successfully!';

          this.newBid = {
            jobId: this.selectedJobId || '',
            message: '',
            price: 0
          };

          this.loadBids();
          this.cdr.detectChanges();
        },

        error: (error) => {
          console.error('Create bid error:', error);

          this.errorMessage =
            error.error?.message || 'Error adding bid.';

          this.cdr.detectChanges();
        }
      });
  }

  // UPDATE BID STATUS - CLIENT ONLY
  updateStatus(
    id: string,
    status: 'ACCEPTED' | 'REJECTED' | 'COMPLETED'
  ): void {

    if (!this.isClient()) {
      this.errorMessage = 'Only clients can update bid status.';
      return;
    }

    this.errorMessage = '';
    this.successMessage = '';

    if (
      this.updatingBidId !== null ||
      this.deletingBidId !== null
    ) {
      return;
    }

    const bidId = String(id);

    this.updatingBidId = bidId;
    this.cdr.detectChanges();

    this.bidsApi.updateBidStatus(id, status)
      .pipe(
        finalize(() => {
          this.updatingBidId = null;
          this.cdr.detectChanges();
        })
      )
      .subscribe({
        next: (response) => {
          this.bids = this.bids.map(bid =>
            String(bid.id) === bidId
              ? {
                  ...bid,
                  status: response.data?.status || status
                }
              : bid
          );

          this.successMessage =
            response.message || 'Bid status updated successfully.';

          this.cdr.detectChanges();
        },

        error: (error) => {
          console.error('Error updating bid:', error);

          this.errorMessage =
            error.error?.message || 'Error updating bid status.';

          this.cdr.detectChanges();
        }
      });
  }

  // DELETE BID - FREELANCER ONLY
  deleteBid(id: string): void {

    if (!this.isFreelancer()) {
      this.errorMessage = 'Only freelancers can delete bids.';
      return;
    }

    this.errorMessage = '';
    this.successMessage = '';

    if (
      this.updatingBidId !== null ||
      this.deletingBidId !== null
    ) {
      return;
    }

    const bidId = String(id);

    this.deletingBidId = bidId;
    this.cdr.detectChanges();

    this.bidsApi.deleteBid(id)
      .pipe(
        finalize(() => {
          this.deletingBidId = null;
          this.cdr.detectChanges();
        })
      )
      .subscribe({
        next: (response) => {
          this.bids = this.bids.filter(
            bid => String(bid.id) !== bidId
          );

          this.successMessage =
            response.message || 'Bid deleted successfully.';

          this.cdr.detectChanges();
        },

        error: (error) => {
          console.error('Delete bid error:', error);

          this.errorMessage =
            error.error?.message || 'Error deleting bid.';

          this.cdr.detectChanges();
        }
      });
  }

  // CONFIRM DELETE
  confirmDelete(id: string): void {

    if (!this.isFreelancer()) return;

    const confirmed = confirm(
      'Are you sure you want to delete this bid?'
    );

    if (confirmed) {
      this.deleteBid(id);
    }
  }

  // CHECK STATUS
  isAccepted(status: string): boolean {
    return status === 'ACCEPTED';
  }

  isCompleted(status: string): boolean {
    return status === 'COMPLETED';
  }

  // TRACK BID ID
  trackByBidId(index: number, bid: Bid): string {
    return String(bid.id);
  }
}
