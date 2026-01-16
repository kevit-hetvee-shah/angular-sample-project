import { Component, inject, OnInit, signal } from '@angular/core';
import { Http } from '../../services/http';
import { environment } from '../../../environments/environment';
import { Auth } from '../../services/auth';
import { Observable, map, switchMap, startWith } from 'rxjs';
import { ListProductResponse, GetProductInterface } from '../../interfaces/product'
import { PaginatedResponseInterface } from '../../interfaces/pagination'
import { AsyncPipe } from '@angular/common';
import { ProductCard } from '../product-card/product-card';
import { Pagination } from '../pagination/pagination'
import { toObservable } from '@angular/core/rxjs-interop';
@Component({
  selector: 'app-product',
  imports: [AsyncPipe, ProductCard, Pagination],
  templateUrl: './product.html',
  styleUrl: './product.css',
})
export class Product implements OnInit {

  request = inject(Http)
  auth = inject(Auth)
  currentPage = signal<number>(1);
  pageSize = signal<number>(10);

  // With Async
  // products$!: Observable<PaginatedResponseInterface<GetProductInterface>>;
  products$ = toObservable(this.currentPage).pipe(
    startWith(1),
    switchMap(page => this.listProducts(page).pipe(
      map((res: ListProductResponse) => res.data)
    ))
  );

  listProducts(page: number = 1): Observable<ListProductResponse> {
    const params = new URLSearchParams({
      page: page.toString(),
      page_size: this.pageSize().toString()
    });

    return this.request.get<ListProductResponse>(`${environment.apiUrl}/products?${params.toString()}`, this.auth.getAuthHeaders())
  }

  ngOnInit() {
    // this.products$ = toObservable(this.currentPage).pipe(
    //   startWith(1),
    //   switchMap(page => this.listProducts(page).pipe(
    //     map((res: ListProductResponse) => res.data)
    //   ))
    // );
  }

  onPageChange(page: number) {
    this.currentPage.set(page);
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
