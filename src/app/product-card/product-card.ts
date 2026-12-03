import { DecimalPipe } from '@angular/common';
import { Component, input, output } from '@angular/core';
import { Product } from '../product.model';

@Component({
  selector: 'app-product-card',
  imports: [DecimalPipe],
  templateUrl: './product-card.html',
})
export class ProductCard {
  product = input.required<Product>();
  added = output<Product>();

  addToCart(): void {
    this.added.emit(this.product());
  }
}
