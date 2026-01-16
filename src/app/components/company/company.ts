import { Component, inject, OnInit, signal } from '@angular/core';
import { Http } from '../../services/http';
import { Auth } from '../../services/auth';
import { Observable, map, startWith, switchMap } from 'rxjs';
import { environment } from '../../../environments/environment';
import { CompanyInterface, ListCompaniesResponse } from '../../interfaces/company'
import { AsyncPipe } from '@angular/common';
import { PaginatedResponseInterface } from '../../interfaces/pagination'
import { Pagination } from '../pagination/pagination'
import { Router } from '@angular/router';
import { toObservable } from '@angular/core/rxjs-interop';
@Component({
  selector: 'app-company',
  imports: [AsyncPipe, Pagination],
  templateUrl: './company.html',
  styleUrl: './company.css',
})
export class Company implements OnInit {
  constructor(private router: Router) { }

  request = inject(Http);
  auth = inject(Auth);
  currentPage = signal<number>(1);
  pageSize = signal<number>(10);

  // companies$ !: Observable<PaginatedResponseInterface<CompanyInterface>>;
  companies$ = toObservable(this.currentPage).pipe(
    startWith(1),
    switchMap(page => this.getCompanies(page).pipe(
      map((res: ListCompaniesResponse) => res.data)
    ))
  );

  getCompanies(page: number = 1): Observable<ListCompaniesResponse> {
    const params = new URLSearchParams({
      page: page.toString(),
      page_size: this.pageSize().toString()
    })
    return this.request.get<ListCompaniesResponse>(`${environment.apiUrl}/companies?${params.toString()}`, this.auth.getAuthHeaders());
  }

  ngOnInit() {
    // this.companies$ = this.getCompanies().pipe(
    //   map((res: ListCompaniesResponse) => res.data)
    // );
  }

  navigateToCompanyProducts(id: string) {
    this.router.navigate(['/company', id])
  }

  onPageChange(page: number) {
    this.currentPage.set(page)
  }
}
