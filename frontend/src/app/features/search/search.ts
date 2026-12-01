import { Component, ChangeDetectorRef, EventEmitter, Output } from '@angular/core';
import { SearchService } from './search.service';
import { finalize } from 'rxjs';
import { Job } from '../jobs/job';

@Component({
  standalone: true,
  selector: 'app-search',
  imports: [],
  styleUrl: './search.css',
  templateUrl: './search.html',
})
export class Search {

  @Output() jobsFound = new EventEmitter<Job[]>();

  keyword = '';
  category = '';
  minBudget: number | null = null;
  maxBudget: number | null = null;

  result: any = null;
  errorMessage = '';
  loading = false;

  constructor(
    private searchService: SearchService,
    private cdr: ChangeDetectorRef
  ) {}

  searchJobs(): void {
    this.loading = true;
    this.errorMessage = '';
    this.result = null;

    this.searchService.searchJobs({
      keyword: this.keyword,
      category: this.category,
      minBudget: this.minBudget ?? undefined,
      maxBudget: this.maxBudget ?? undefined
    })
    .pipe(
      finalize(() => {
        this.loading = false;
        this.cdr.detectChanges();
      })
    )
    .subscribe({
      next: (response) => {
        this.result = response;
        this.jobsFound.emit(response.data || []);
        this.cdr.detectChanges();
      },
      error: (error) => {
        console.error('Search error:', error);
        this.errorMessage =
          error.error?.message || 'Search failed. Please try again.';
        this.cdr.detectChanges();
      }
    });
  }

  toNumber(value: string): number | null {
    return value ? Number(value) : null;
  }
}