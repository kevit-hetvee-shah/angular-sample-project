import { Component, inject, OnInit } from '@angular/core';
import { Http } from '../../services/http';
import { environment } from '../../../environments/environment';
import { Auth } from '../../services/auth';
import { Observable, map } from 'rxjs';
import { ListProductResponse, ListProductsInterface, GetProductInterface } from '../../interfaces/product'
import { RouterLink } from '@angular/router';
import { AsyncPipe } from '@angular/common';
import { toSignal } from '@angular/core/rxjs-interop';

@Component({
  selector: 'app-product',
  imports: [RouterLink, AsyncPipe],
  templateUrl: './product.html',
  styleUrl: './product.css',
})
export class Product implements OnInit {

  request = inject(Http)
  auth = inject(Auth)
  private readonly apiUrl = `${environment.apiUrl}/products`


  // With Async
  products$!: Observable<GetProductInterface[]>;
  
  listProducts(): Observable<ListProductResponse> {
    return this.request.get<ListProductResponse>(this.apiUrl, this.auth.getAuthHeaders())
  }
  ngOnInit() {
    this.products$ = this.listProducts().pipe(
      map((res: ListProductResponse) => res.data)
    );
  // --------------------------------------------------------------------
  }
  // With Signal
  // products$ = this.request.get<ListProductResponse>(this.apiUrl, this.auth.getAuthHeaders()).
  // pipe(map(res => res.data))
  // products = toSignal(this.products$, { initialValue: [] as GetProductInterface[] });
  // ngOnInit() { }

}
