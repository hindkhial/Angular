import { DecimalPipe } from '@angular/common';
import { Component, computed, signal } from '@angular/core';
import { Product } from '../product.model';
import { ProductCard } from '../product-card/product-card';

@Component({
  selector: 'app-catalogue',
  imports: [DecimalPipe, ProductCard],
  templateUrl: './catalogue.html',
})
export class Catalogue {
  products = signal<Product[]>([
    { id: 1, name: 'Pink headphones', price: 249, category: 'Accessories' },
    { id: 2, name: 'Wireless mouse', price: 89, category: 'Accessories' },
    { id: 3, name: 'Class notebook', price: 35, category: 'Stationery' },
    { id: 4, name: 'Pastel pens', price: 19, category: 'Stationery' },
  ]);
  selectedCategory = signal('All');
  categories = computed(() => [...new Set(this.products().map(product => product.category))]);
  filteredProducts = computed(() => this.products().filter(product =>
    this.selectedCategory() === 'All' || product.category === this.selectedCategory()
  ));
  cart = signal<Product[]>([]);
  cartCount = computed(() => this.cart().length);
  total = computed(() => this.cart().reduce((sum, product) => sum + product.price, 0));

  addToCart(product: Product): void {
    this.cart.update(items => [...items, product]);
  }

  clearCart(): void {
    this.cart.set([]);
  }
}
