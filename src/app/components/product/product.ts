import { Component, inject, OnInit } from '@angular/core';
import { Http } from '../../services/http';
import { environment } from '../../../environments/environment';
import { Auth } from '../../services/auth';
import { Observable } from 'rxjs';
import { ListProductResponse, ListProductsInterface, GetProductInterface } from '../../interfaces/product'
import { Router, RouterLink } from '@angular/router';
import { JsonPipe } from '@angular/common';
@Component({
  selector: 'app-product',
  imports: [RouterLink, JsonPipe],
  templateUrl: './product.html',
  styleUrl: './product.css',
})
export class Product implements OnInit {
  constructor(router: Router) { }

  request = inject(Http)
  auth = inject(Auth)
  products: GetProductInterface[] = []

  private readonly apiUrl = `${environment.apiUrl}/products`


  listProducts(): Observable<ListProductResponse> {
    const headers = this.auth.getAuthHeaders()
    return this.request.get<ListProductResponse>(this.apiUrl, headers)
  }


  loadProducts() {
    console.log("Loading Products.....")
    this.listProducts().subscribe({
      next: (response) => {
        if (response.success) {
          console.log("SUCCESS", response)
          this.products = response.data;
          // this.setProducts(response.data);
          console.log(this.products, ")))))))))))))))))))))")
        }
      },
      error: (error) => {
        console.log("ERROR")
      }
    })
  }

  ngOnInit() {
    console.log("INIT")
    console.log(this.products, "BEFORE");
    this.loadProducts()
    console.log(this.products, "AFTER");
  }
}
