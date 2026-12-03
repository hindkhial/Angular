import { Injectable, computed, signal } from '@angular/core';
import { Product } from '../product.model';

@Injectable({ providedIn: 'root' })
export class CartService {
  private state = signal<Product[]>([]);

  readonly items = this.state.asReadonly();
  readonly count = computed(() => this.items().length);
  readonly total = computed(() =>
    this.items().reduce((sum, product) => sum + product.price, 0)
  );

  add(product: Product): void {
    this.state.update(items => [...items, product]);
  }

  clear(): void {
    this.state.set([]);
  }
}
