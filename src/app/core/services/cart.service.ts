import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { ICartItem, IProduct } from './models/product.model';
import { environment } from '../../../enviroments/enviroment';
import { Router } from '@angular/router';

@Injectable({
  providedIn: 'root'
})
export class CartService {
  private apiUrl = environment.apiURL + 'cart';
  public cartItems: ICartItem[] = [];
  private router = inject(Router);

  get totalItems() {
    return this.cartItems.reduce((acc, item) => acc + item.quantity, 0);
  }

  get totalPrice() {
    return this.cartItems.reduce((acc, item) => acc + (item.product.price * item.quantity), 0);
  }

  constructor(private http: HttpClient) {
    this.loadCart();
  }

  loadCart() {
    const token = localStorage.getItem('token');
    if (!token) return;

    this.http.get<{ data: { items: ICartItem[] } }>(this.apiUrl).subscribe({
      next: (res) => {
        if (res.data && res.data.items) {
          this.cartItems = res.data.items;
        }
      },
      error: (err) => console.error('Error loading cart', err)
    });
  }

  addToCart(product: IProduct, quantity: number = 1) {
    const token = localStorage.getItem('token');
    if (!token) {
      alert('Please login to add items to your cart.');
      this.router.navigate(['/login']);
      return;
    }

    this.http.post<any>(`${this.apiUrl}/add`, { productId: product._id, quantity }).subscribe({
      next: () => {
        alert(`${quantity} x ${product.name} added to cart!`);
        this.loadCart();
      },
      error: (err) => {
        console.error('Error adding to cart', err);
        alert(err.error?.message || 'Failed to add product to cart. Please try again.');
      }
    });
  }

  updateQuantity(productId: string, quantity: number) {
    this.http.patch<any>(`${this.apiUrl}/update-quantity`, { productId, quantity }).subscribe({
      next: () => {
        this.loadCart();
      },
      error: (err) => {
        console.error('Error updating quantity', err);
        if (err.error?.message) {
          alert(err.error.message);
        }
      }
    });
  }

  removeFromCart(productId: string) {
    this.http.delete<any>(`${this.apiUrl}/remove/${productId}`).subscribe({
      next: () => {
        this.loadCart();
      },
      error: (err) => console.error('Error removing from cart', err)
    });
  }

  clearCart() {
    this.http.delete<any>(`${this.apiUrl}/clear`).subscribe({
      next: () => {
        this.cartItems = [];
      },
      error: (err) => console.error('Error clearing cart', err)
    });
  }
}
