import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';

import { BidsApi, Bid } from '../../../bids/bids-api';

@Component({
  selector: 'app-freelancer-dashboard',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './freelancer-dashboard.html',
  styleUrl: './freelancer-dashboard.css'
})
export class FreelancerDashboard implements OnInit {

  private bidsApi = inject(BidsApi);
  private router = inject(Router);

  myBids: Bid[] = [];
  currentUserId = '';

  ngOnInit(): void {
    const savedUser = localStorage.getItem('user');

    if (savedUser) {
      const user = JSON.parse(savedUser);
      this.currentUserId = String(user.id);

      this.loadMyBids();
    } else {
      console.error('No logged-in user found!');
    }
  }

  goToProfile(): void {
    this.router.navigate(['/profile']);
  }

  loadMyBids(): void {
    this.bidsApi.getAllBids().subscribe({
      next: (response) => {
        this.myBids = response.data.filter(
          bid => String(bid.studentId) === this.currentUserId
        );
      },
      error: (error) => {
        console.error('Error loading bids:', error);
      }
    });
  }

  getBidsByStatus(status: string): Bid[] {
    return this.myBids.filter(bid => bid.status === status);
  }
}