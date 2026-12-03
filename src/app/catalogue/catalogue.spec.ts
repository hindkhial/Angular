import { TestBed } from '@angular/core/testing';
import { Catalogue } from './catalogue';
import { CartService } from '../services/cart.service';

describe('Catalogue cart interaction', () => {
  it('adds products through the card event and clears the shared cart', async () => {
    const fixture = TestBed.createComponent(Catalogue);
    await fixture.whenStable();

    const element: HTMLElement = fixture.nativeElement;
    const service = TestBed.inject(CartService);
    const addButton = element.querySelector<HTMLButtonElement>('app-product-card button')!;
    const cart = element.querySelector<HTMLElement>('[aria-labelledby="cart-heading"]')!;

    addButton.click();
    addButton.click();
    await fixture.whenStable();

    expect(service.count()).toBe(2);
    expect(service.total()).toBe(498);
    expect(cart.querySelectorAll('li').length).toBe(2);
    expect(cart.textContent).toContain('498.00 DH');

    cart.querySelector<HTMLButtonElement>('button')!.click();
    await fixture.whenStable();

    expect(service.items()).toEqual([]);
    expect(service.total()).toBe(0);
    expect(cart.textContent).toContain('Your cart is empty.');
    expect(cart.querySelector<HTMLButtonElement>('button')!.disabled).toBe(true);
  });
});
