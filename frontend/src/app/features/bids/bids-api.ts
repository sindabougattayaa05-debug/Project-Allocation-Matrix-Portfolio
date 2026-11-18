
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface Bid {
  id: number;
  message: string;
  price: number | string;
  status: string;
  createdAt: string;
  updatedAt: string;
}

@Injectable({
  providedIn: 'root'
})
export class BidsApi {

  private http = inject(HttpClient);

  private apiUrl = 'http://localhost:3000/api/bids';

  getAllBids(): Observable<Bid[]> {
    return this.http.get<Bid[]>(this.apiUrl);
  }
  createBid(data: { message: string; price: number }): Observable<any> {
  return this.http.post(this.apiUrl, data);
}
  deleteBid(id: number): Observable<any> {
  return this.http.delete(`${this.apiUrl}/${id}`);
}
updateBidStatus(
  id: number,
  status: 'PENDING' | 'ACCEPTED' | 'REJECTED'
): Observable<any> {
  return this.http.patch(`${this.apiUrl}/${id}/status`, { status });
}
}
