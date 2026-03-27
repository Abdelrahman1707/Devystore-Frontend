import { Component, inject, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CartService } from '../../core/services/cart.service';
import { RouterLink, Router } from '@angular/router';
import { OrderService } from '../../core/services/order.service';
import { FormsModule } from '@angular/forms';
import { environment } from '../../../enviroments/enviroment';
import { UserService } from '../../core/services/user-service';
import { IAddress } from '../../core/services/models/user.model';

@Component({
  selector: 'app-cart',
  standalone: true,
  imports: [CommonModule, RouterLink, FormsModule],
  templateUrl: './cart.html',
  styleUrl: './cart.css'
})
export class Cart implements OnInit {
  cartService = inject(CartService);
  orderService = inject(OrderService);
  userService = inject(UserService);
  router = inject(Router);
  private cdr = inject(ChangeDetectorRef);

  get cartItems() { return this.cartService.cartItems; }
  get totalPrice() { return this.cartService.totalPrice; }
  staticURL = environment.staticFilesUrl;

  shippingAddress = '';
  userAddresses: IAddress[] = [];
  isProcessing = false;

  ngOnInit(): void {
    this.fetchUserProfile();
  }

  fetchUserProfile() {
    this.userService.getUserProfile().subscribe({
      next: (res: any) => {
        if (res.data) {
          this.userAddresses = res.data.addresses || [];
          const defaultAddr = this.userAddresses.find(a => a.isDefault) || this.userAddresses[0];
          if (defaultAddr) {
            this.shippingAddress = defaultAddr.address;
          }
        }
        this.cdr.detectChanges();
      },
      error: (err: any) => console.error('Error fetching profile for cart', err)
    });
  }

  selectAddress(addr: string) {
    this.shippingAddress = addr;
  }

  updateQuantity(productId: string, quantity: number) {
    this.cartService.updateQuantity(productId, quantity);
  }

  increment(productId: string, currentQty: number) {
    this.updateQuantity(productId, currentQty + 1);
  }

  decrement(productId: string, currentQty: number) {
    if (currentQty > 1) {
      this.updateQuantity(productId, currentQty - 1);
    } else {
      this.remove(productId);
    }
  }

  remove(productId: string) {
    this.cartService.removeFromCart(productId);
  }

  clear() {
    this.cartService.clearCart();
  }

  checkout() {
    if (!this.shippingAddress) {
      alert('Please enter a shipping address');
      return;
    }

    this.isProcessing = true;
    this.orderService.createOrder(this.shippingAddress).subscribe({
      next: (res) => {
        alert('Order placed successfully!');
        this.cartService.clearCart();
        this.router.navigate(['/account']);
        this.isProcessing = false;
      },
      error: (err) => {
        console.error('Checkout error', err);
        alert('Failed to place order: ' + (err.error?.message || 'Unknown error'));
        this.isProcessing = false;
      }
    });
  }
}
