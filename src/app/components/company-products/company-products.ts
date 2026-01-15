import { Component, inject, OnInit } from '@angular/core';
import { Http } from '../../services/http';
import { Auth } from '../../services/auth';
import { Observable, map } from 'rxjs';
import { ListCategoryProductsResponse, CategoryProductInterface } from '../../interfaces/categories';
import { environment } from '../../../environments/environment';
import { ActivatedRoute } from '@angular/router';
import { AsyncPipe } from '@angular/common';
import { ProductCard } from '../product-card/product-card';
@Component({
  selector: 'app-company-products',
  imports: [AsyncPipe, ProductCard],
  templateUrl: './company-products.html',
  styleUrl: './company-products.css',
})
export class CompanyProducts implements OnInit {
  request = inject(Http);
  auth = inject(Auth);
  route = inject(ActivatedRoute)

  companyDetails$ !: Observable<CategoryProductInterface>

  getCompanyProducts(companyId: string): Observable<ListCategoryProductsResponse> {
    return this.request.get<ListCategoryProductsResponse>(`${environment.apiUrl}/companies/${companyId}`, this.auth.getAuthHeaders())
  }

  ngOnInit(): void {
    const companyId = this.route.snapshot.paramMap.get("id")!;
    this.companyDetails$ = this.getCompanyProducts(companyId).pipe(
      map((res: ListCategoryProductsResponse) => res.data)
    );
  }
}
