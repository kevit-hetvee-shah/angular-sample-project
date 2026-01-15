import { Component, inject, OnInit } from '@angular/core';
import { Http } from '../../services/http';
import { environment } from '../../../environments/environment';
import { Auth } from '../../services/auth';
import { Observable, map } from 'rxjs';
import { ListProductResponse, GetProductInterface } from '../../interfaces/product'
import { AsyncPipe } from '@angular/common';
import { toSignal } from '@angular/core/rxjs-interop';
import { ProductCard } from '../product-card/product-card';
@Component({
  selector: 'app-product',
  imports: [AsyncPipe, ProductCard],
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
  }

  // --------------------------------------------------------------------

  // With Signal
  // products$ = this.request.get<ListProductResponse>(this.apiUrl, this.auth.getAuthHeaders()).
  // pipe(map(res => res.data))
  // products = toSignal(this.products$, { initialValue: [] as GetProductInterface[] });
  // ngOnInit() { }



  // products: GetProductInterface[] = []

  // listProducts(): Observable<ListProductResponse> {
  //   const headers = this.auth.getAuthHeaders()
  //   return this.request.get<ListProductResponse>(this.apiUrl, headers)
  // }

  // loadProducts() {
  //   console.log("Loading Products.....")
  //   this.listProducts().subscribe({
  //     next: (response) => {
  //       if (response.success) {
  //         console.log("SUCCESS", response)
  //         this.products = response.data;
  //         console.log(this.products)
  //       }
  //     },
  //     error: (error) => {
  //       console.log("ERROR")
  //     }
  //   })
  // }

  handleAddToCart(product: GetProductInterface) {
    console.log(`Product: ${product.name} added to cart.`)
  }

  // async ngOnInit() {
  //   console.log("INIT")
  //   this.loadProducts()
  // }
}
