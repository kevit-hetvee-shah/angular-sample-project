import { Component, inject, OnInit } from '@angular/core';
import { RouterLink, ActivatedRoute } from '@angular/router';
import { Http } from '../../services/http';
import { Auth } from '../../services/auth';
import { environment } from '../../../environments/environment';
import { Observable, map } from 'rxjs';
import { AsyncPipe } from '@angular/common';

import { GetProductResponse, ProductDetailInterface } from '../../interfaces/product';

@Component({
  selector: 'app-product-detail',
  imports: [RouterLink, AsyncPipe],
  templateUrl: './product-detail.html',
  styleUrl: './product-detail.css',
})
export class ProductDetail implements OnInit {
  request = inject(Http);
  auth = inject(Auth);
  route = inject(ActivatedRoute);

  product$!: Observable<ProductDetailInterface>;

  getProduct(id: string): Observable<GetProductResponse> {
    return this.request.get<GetProductResponse>(`${environment.apiUrl}/products/${id}`, this.auth.getAuthHeaders())
  }

  ngOnInit() {
    const productId = this.route.snapshot.paramMap.get('id')!;
    this.product$ = this.getProduct(productId).pipe(
      map((res: GetProductResponse) => res.data));
  }
}
