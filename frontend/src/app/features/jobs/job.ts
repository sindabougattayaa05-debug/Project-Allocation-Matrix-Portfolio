
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface Job {
  id?: number;
  title: string;
  description: string;
  category: string;
  skills: string[] | string;
  budget: number;
  deadline: string;
  status?: string;
  postedBy?: string;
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

  // Get all jobs
  getJobs(): Observable<JobsResponse> {
    return this.http.get<JobsResponse>(this.apiUrl);
  }
    // Get jobs posted by one client
  getMyJobs(userId: string): Observable<JobsResponse> {
    return this.http.get<JobsResponse>(
      `${this.apiUrl}/my/${userId}`
    );
  }
  // Create job
  createJob(job: Job): Observable<any> {
    return this.http.post(this.apiUrl, job);
  }

  // Get job by ID
  getJobById(id: number): Observable<any> {
    return this.http.get(`${this.apiUrl}/${id}`);
  }

  // Update job
  updateJob(id: number, job: Partial<Job>): Observable<any> {
    return this.http.put(`${this.apiUrl}/${id}`, job);
  }

  // Delete job
  deleteJob(id: number): Observable<any> {
    return this.http.delete(`${this.apiUrl}/${id}`);
  }
 
}
