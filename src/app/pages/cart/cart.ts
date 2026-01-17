import { Component } from '@angular/core';
import { Observable } from 'rxjs';
import { CartService, CartItem } from '../../core/services/cart.service';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-cart',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './cart.html',
  styleUrls: ['./cart.css'],
})
export class CartComponent {
  cart$: Observable<CartItem[]>;

  constructor(private cartService: CartService) {
    this.cart$ = this.cartService.cart$;
  }

  getTotal(cartItems: CartItem[]): number {
    return cartItems.reduce((acc, item) => acc + item.price * item.quantity, 0);
  }
}
