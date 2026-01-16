import { Component, input, output, computed } from '@angular/core';
import { PaginationInterface } from '../../interfaces/pagination';

@Component({
  selector: 'app-pagination',
  imports: [],
  templateUrl: './pagination.html',
  styleUrl: './pagination.css',
})
export class Pagination {
  pagination = input.required<PaginationInterface>();
  pageChange = output<number>();
  maxVisiblePages = input<number>(3);

  currentPage = computed(() => this.pagination().page);
  totalPages = computed(() => this.pagination().total_pages);
  total = computed(() => this.pagination().total);
  page_size = computed(() => this.pagination().page_size);

  visiblePages = computed(() => {
    const current = this.currentPage();
    const total = this.totalPages();
    const maxVisible = this.maxVisiblePages();

    if (total < maxVisible) {
      return Array.from({ length: total }, (_, i) => i + 1);
    }

    let startPage: number;
    let endPage: number;
    const halfVisible = Math.floor(maxVisible / 2);

    if (current <= halfVisible) {
      startPage = 1;
      endPage = maxVisible;
    }
    else if (current + halfVisible >= total) {
      endPage = total;
      startPage = total - maxVisible;
    }
    else {
      startPage = current - halfVisible;
      endPage = current + halfVisible
    }

    return Array.from({length: endPage - startPage +1}, (_,i) => startPage + i)
  })

  goToPage(page: number) {
    if ((page >= 1 && page <= this.totalPages()) && page != this.currentPage()) {
      this.pageChange.emit(page);
    }
  }

  goToFirst() {
    this.goToPage(1)
  }

  goToLast() {
    this.goToPage(this.totalPages())
  }

  goToPrevious() {
    this.goToPage(this.currentPage() - 1)
  }

  goToNext() {
    this.goToPage(this.currentPage() + 1)
  }

  isFirstPage() {
    return this.currentPage() === 1
  }

  isLastPage() {
    return this.currentPage() === this.totalPages()
  }

  hasGapBefore(page: number) {
    return page > 1 && page <= this.visiblePages()[0];
  }

  hasGapAfter(page: number) {
    return page < this.totalPages() - 1 && page >= this.visiblePages()[this.visiblePages().length - 1]; 
  }
}
