
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { BidsApi, Bid } from './bids-api';

@Component({
  selector: 'app-bids',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './bids.html',
  styleUrl: './bids.css'
})
export class Bids implements OnInit {

  bids: Bid[] = [];
  errorMessage = '';

  newBid = {
    message: '',
    price: 0
  };

  constructor(private bidsApi: BidsApi) {}

  ngOnInit(): void {
    this.loadBids();
  }

  // Get all bids
 loadBids(): void {
  this.bidsApi.getAllBids().subscribe({
    next: (data) => {
      console.log('BIDS RECEIVED:', data);
      this.bids = data;
      console.log('BIDS LENGTH:', this.bids.length);
console.log('BIDS DATA:', this.bids);
      this.errorMessage = '';
    },
    error: (error) => {
      console.error('Error loading bids:', error);
      this.errorMessage = 'Error loading bids';
    }
  });
}

  // Add new bid
  addBid(): void {
    if (
      !this.newBid.message.trim() ||
      this.newBid.price <= 0
    ) {
      this.errorMessage = 'Please enter a valid message and price';
      return;
    }

    this.bidsApi.createBid(this.newBid).subscribe({
      next: () => {
        this.newBid = {
          message: '',
          price: 0
        };

        this.errorMessage = '';
        this.loadBids();
      },
      error: (error) => {
        console.error('Error adding bid:', error);
        this.errorMessage = 'Error adding bid';
      }
    });
  }

  // Accept, Reject or Reset bid status
  updateStatus(
    id: number,
    status: 'PENDING' | 'ACCEPTED' | 'REJECTED'
  ): void {

    this.bidsApi.updateBidStatus(id, status).subscribe({
      next: () => {
        this.loadBids();
      },
      error: (error) => {
        console.error('Error updating bid status:', error);
        this.errorMessage = 'Error updating bid status';
      }
    });
  }

  // Delete bid
  deleteBid(id: number): void {
    this.bidsApi.deleteBid(id).subscribe({
      next: () => {
        this.loadBids();
      },
      error: (error) => {
        console.error('Error deleting bid:', error);
        this.errorMessage = 'Error deleting bid';
      }
    });
  }

  // Confirm before deleting
  confirmDelete(id: number): void {
    const confirmed = confirm(
      'Are you sure you want to delete this bid?'
    );

    if (confirmed) {
      this.deleteBid(id);
    }
  }

}
