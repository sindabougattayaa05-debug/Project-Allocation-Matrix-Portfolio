
import { Component, ChangeDetectorRef, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { SearchService } from './search.service';
import { finalize } from 'rxjs';

@Component({
  selector: 'app-search',
  standalone: true,
  imports: [],
  styleUrl: './search.css',
  templateUrl: './search.html',
})
export class Search implements OnInit {

  keyword = '';
  category = '';
  minBudget: number | null = null;
  maxBudget: number | null = null;

  result: any = null;
  errorMessage = '';
  loading = false;

  constructor(
    private searchService: SearchService,
    private cdr: ChangeDetectorRef,
    private route: ActivatedRoute
  ) {}

  ngOnInit(): void {
    this.route.queryParamMap.subscribe(params => {
      const keyword = params.get('keyword');

      if (keyword) {
        this.keyword = keyword;
        this.searchJobs();
      }
    });
  }

  searchJobs() {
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
        this.cdr.detectChanges();
      },
      error: (error) => {
        console.error('Search error:', error);
        this.errorMessage =
          error.error?.message || error.message ||
          'Search failed. Please try again.';
        this.cdr.detectChanges();
      }
    });
  }

  toNumber(value: string): number | null {
    return value ? Number(value) : null;
  }
}
