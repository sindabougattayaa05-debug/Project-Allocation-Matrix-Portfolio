
import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';

import { BidsApi, Bid } from '../../../bids/bids-api';
import { JobService, Job } from '../../../jobs/job';

@Component({
  selector: 'app-freelancer-dashboard',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './freelancer-dashboard.html',
  styleUrl: './freelancer-dashboard.css'
})
export class FreelancerDashboard implements OnInit {

  private bidsApi = inject(BidsApi);
  private jobService = inject(JobService);

  availableJobs: Job[] = [];
  myBids: Bid[] = [];

  currentUserId = '';

  ngOnInit(): void {
    // Récupérer l'utilisateur connecté
    const savedUser = localStorage.getItem('user');

    if (savedUser) {
      const user = JSON.parse(savedUser);
      this.currentUserId = String(user.id);

      this.loadAvailableJobs();
      this.loadMyBids();
    } else {
      console.error('No logged-in user found!');
    }
  }

  // Get all available jobs
  loadAvailableJobs(): void {
    this.jobService.getJobs().subscribe({
      next: (response) => {
        this.availableJobs = response.data.filter(
          (job) => job.status === 'open'
        );
      },
      error: (error) => {
        console.error('Error loading jobs:', error);
      }
    });
  }

  // Get bids of the connected freelancer
  loadMyBids(): void {
    this.bidsApi.getAllBids().subscribe({
      next: (response) => {
        this.myBids = response.data.filter(
          (bid) => String(bid.studentId) === this.currentUserId
        );
      },
      error: (error) => {
        console.error('Error loading bids:', error);
      }
    });
  }

  // Filter bids by status
  getBidsByStatus(status: string): Bid[] {
    return this.myBids.filter(
      (bid) => bid.status === status
    );
  }
}
