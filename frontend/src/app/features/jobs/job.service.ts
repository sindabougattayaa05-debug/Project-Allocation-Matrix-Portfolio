
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface Job {
  id: string;
  title: string;
  description: string;
  status: string;
}

export interface JobsResponse {
  success: boolean;
  count: number;
  data: Job[];
}

@Injectable({
  providedIn: 'root'
})
export class JobService {

  private http = inject(HttpClient);

  private apiUrl = 'http://localhost:3000/api/jobs';

  getAllJobs(): Observable<JobsResponse> {
    return this.http.get<JobsResponse>(this.apiUrl);
  }
}
