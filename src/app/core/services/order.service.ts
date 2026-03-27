import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../../enviroments/enviroment';
import { IOrder } from './models/product.model';

@Injectable({
  providedIn: 'root'
})
export class OrderService {
  private apiUrl = environment.apiURL + 'order';

  constructor(private http: HttpClient) {}

  createOrder(shippingAddress: string) {
    return this.http.post<{ message: string, data: IOrder }>(`${this.apiUrl}/create`, { shippingAddress });
  }

  getMyOrders() {
    return this.http.get<{ data: IOrder[] }>(`${this.apiUrl}/my-orders`);
  }

  // Admin methods
  getAllOrders() {
    return this.http.get<{ data: IOrder[] }>(`${this.apiUrl}/all-orders`);
  }

  updateOrderStatus(orderId: string, status: string) {
    return this.http.patch<{ message: string, data: IOrder }>(`${this.apiUrl}/status/${orderId}`, { status });
  }

  cancelOrder(orderId: string) {
    return this.http.post<{ message: string, data: IOrder }>(`${this.apiUrl}/cancel/${orderId}`, {});
  }
}
