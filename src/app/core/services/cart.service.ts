import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { map } from 'rxjs/operators';

export interface CartItem {
  id: number;
  productName: string;
  variantId: number;
  variantName: string;
  price: number;
  quantity: number;
}

@Injectable({ providedIn: 'root' })
export class CartService {
  private cartSubject: BehaviorSubject<CartItem[]>;

  cart$: Observable<CartItem[]>;
  cartItemCount$: Observable<number>;

  constructor() {
    const storedCart = localStorage.getItem('cart');
    const initialCart: CartItem[] = storedCart ? JSON.parse(storedCart) : [];

    this.cartSubject = new BehaviorSubject<CartItem[]>(initialCart);
    this.cart$ = this.cartSubject.asObservable();

    this.cartItemCount$ = this.cart$.pipe(
      map(items => items.reduce((acc, item) => acc + item.quantity, 0))
    );
  }

  private updateCart(cart: CartItem[]) {
    this.cartSubject.next(cart);
    localStorage.setItem('cart', JSON.stringify(cart));
  }

  addToCart(item: CartItem) {
    const currentCart = this.cartSubject.value;

    const existingItem = currentCart.find(
      i => i.id === item.id && i.variantId === item.variantId
    );

    if (existingItem) {
      existingItem.quantity += item.quantity;
    } else {
      currentCart.push(item);
    }

    this.updateCart([...currentCart]);
    console.log('Adding to cart:', item);
    console.log('Current cart:', currentCart);
  }
  

  removeFromCart(item: CartItem) {
    const updatedCart = this.cartSubject.value.filter(
      i => !(i.id === item.id && i.variantId === item.variantId)
    );
    this.updateCart(updatedCart);
  }

  clearCart() {
    this.updateCart([]);
  }
}
