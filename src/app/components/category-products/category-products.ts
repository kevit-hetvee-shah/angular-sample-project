import { Component, inject, OnInit } from '@angular/core';
import { Http } from '../../services/http';
import { Auth } from '../../services/auth';
import { Observable, map, switchMap } from 'rxjs';
import { ActivatedRoute } from '@angular/router';
import { CategoryProductInterface, ListCategoryProductsResponse } from '../../interfaces/categories';
import { environment } from '../../../environments/environment';
import { AsyncPipe } from '@angular/common';
import { ProductCard } from '../product-card/product-card';

@Component({
  selector: 'app-category-products',
  imports: [AsyncPipe, ProductCard],
  templateUrl: './category-products.html',
  styleUrl: './category-products.css',
})
export class CategoryProducts {
  request = inject(Http);
  auth = inject(Auth);
  route = inject(ActivatedRoute);
  category$ !: Observable<CategoryProductInterface>;

  getCategoryProducts(categoryId: string): Observable<ListCategoryProductsResponse> {
    return this.request.get<ListCategoryProductsResponse>(`${environment.apiUrl}/categories/${categoryId}`, this.auth.getAuthHeaders())
  }

  ngOnInit() {
    this.category$ = this.route.paramMap.pipe(
      map(params => params.get("id")!),
      switchMap(categoryId => this.getCategoryProducts(categoryId)),
      map(res => res.data)
    );
  }
}
