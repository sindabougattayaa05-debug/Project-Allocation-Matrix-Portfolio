
import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class SearchService {

private apiUrl = '/api/search/jobs';

  constructor(private http: HttpClient) {}

  searchJobs(filters: {
    keyword?: string;
    category?: string;
    minBudget?: number;
    maxBudget?: number;
  }): Observable<any> {

    let params = new HttpParams();

    if (filters.keyword) {
      params = params.set('keyword', filters.keyword);
    }

    if (filters.category) {
      params = params.set('category', filters.category);
    }

    if (filters.minBudget !== undefined) {
      params = params.set('minBudget', filters.minBudget);
    }

    if (filters.maxBudget !== undefined) {
      params = params.set('maxBudget', filters.maxBudget);
    }

    return this.http.get<any>(this.apiUrl, { params });
  }
}
