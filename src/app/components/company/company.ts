import { Component, inject, OnInit } from '@angular/core';
import { Http } from '../../services/http';
import { Auth } from '../../services/auth';
import { Observable, map } from 'rxjs';
import { environment } from '../../../environments/environment';
import { CompanyInterface, ListCompaniesResponse } from '../../interfaces/company'
import { AsyncPipe } from '@angular/common';
import { RouterLink, Router } from '@angular/router';
@Component({
  selector: 'app-company',
  imports: [AsyncPipe, RouterLink],
  templateUrl: './company.html',
  styleUrl: './company.css',
})
export class Company implements OnInit {
  constructor(private router: Router) { }

  request = inject(Http);
  auth = inject(Auth);

  companies$ !: Observable<CompanyInterface[]>;

  getCompanies(): Observable<ListCompaniesResponse> {
    return this.request.get<ListCompaniesResponse>(`${environment.apiUrl}/companies`, this.auth.getAuthHeaders());
  }

  ngOnInit() {
    this.companies$ = this.getCompanies().pipe(
      map((res: ListCompaniesResponse) => res.data)
    );
  }

  navigateToCompanyProducts(id: string) {
    this.router.navigate(['/company', id])
  }
}
