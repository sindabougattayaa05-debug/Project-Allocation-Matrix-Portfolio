
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

// ===============================
// BID INTERFACE
// ===============================
export interface Bid {
  id: string;
  jobId: string;
  studentId: string;
  message: string;
  price: number | string;
  status: 'PENDING' | 'ACCEPTED' | 'REJECTED' | 'COMPLETED';
  createdAt: string;
  updatedAt: string;
}

// ===============================
// API RESPONSE - ALL BIDS
// ===============================
export interface BidsResponse {
  success: boolean;
  count: number;
  data: Bid[];
}

// ===============================
// API RESPONSE - SINGLE BID
// ===============================
export interface SingleBidResponse {
  message: string;
  data: Bid;
}

// ===============================
// CREATE BID DATA
// ===============================
export interface CreateBidData {
  jobId: string;
  studentId: string;
  message: string;
  price: number;
}

// ===============================
// BIDS API SERVICE
// ===============================
@Injectable({
  providedIn: 'root'
})
export class BidsApi {

  private http = inject(HttpClient);

  private apiUrl = 'http://localhost:3000/api/bids';

  // GET ALL BIDS
  getAllBids(): Observable<BidsResponse> {
    return this.http.get<BidsResponse>(this.apiUrl);
  }

  // CREATE BID
  createBid(data: CreateBidData): Observable<SingleBidResponse> {
    return this.http.post<SingleBidResponse>(
      this.apiUrl,
      data
    );
  }

  // DELETE BID
  deleteBid(id: string): Observable<any> {
    return this.http.delete<any>(
      `${this.apiUrl}/${id}`
    );
  }

  // UPDATE BID STATUS
  updateBidStatus(
    id: string,
    status: 'ACCEPTED' | 'REJECTED' | 'COMPLETED'
  ): Observable<SingleBidResponse> {

    return this.http.patch<SingleBidResponse>(
      `${this.apiUrl}/${id}/status`,
      { status }
    );
  }

}
