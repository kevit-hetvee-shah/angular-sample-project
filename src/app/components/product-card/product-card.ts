import { Component, input, output } from '@angular/core';
import { GetProductInterface } from '../../interfaces/product';
import { RouterLink } from '@angular/router';
@Component({
  selector: 'app-product-card',
  imports: [RouterLink],
  templateUrl: './product-card.html',
  styleUrl: './product-card.css',
})
export class ProductCard {
  product = input.required<GetProductInterface>();

  addToCart = output<GetProductInterface>();

  onAddToCart() {
    console.log(`Adding product: ${this.product().name} to cart.`);
    this.addToCart.emit(this.product());

  }
}
