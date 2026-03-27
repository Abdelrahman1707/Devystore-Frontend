import { Component, OnInit, inject, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { OrderService } from '../../core/services/order.service';
import { IOrder } from '../../core/services/models/product.model';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-list-orders',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './list-orders.html',
  styleUrl: './list-orders.css',
})
export class ListOrders implements OnInit {
  orderService = inject(OrderService);
  private cdr = inject(ChangeDetectorRef);
  orders: IOrder[] = [];
  isLoading = true;

  statuses = ['pending', 'preparing', 'shipped', 'delivered', 'cancelled by admin', 'cancelled by user'];

  ngOnInit(): void {
    this.fetchOrders();
  }

  fetchOrders() {
    this.isLoading = true;
    this.orderService.getAllOrders().subscribe({
      next: (res) => {
        this.orders = res.data;
        this.isLoading = false;
        this.cdr.detectChanges();
      },
      error: (err) => {
        console.error('Error fetching orders', err);
        this.isLoading = false;
      }
    });
  }

  updateStatus(orderId: string, event: any) {
    const newStatus = event.target.value;
    this.orderService.updateOrderStatus(orderId, newStatus).subscribe({
      next: (res) => {
        alert('Order status updated successfully');
        this.fetchOrders();
      },
      error: (err) => {
        console.error('Error updating status', err);
        alert('Failed to update status');
      }
    });
  }

  getStatusBadgeClass(status: string) {
    switch (status) {
      case 'pending': return 'bg-yellow-100 text-yellow-700 border-yellow-200';
      case 'preparing': return 'bg-orange-100 text-orange-700 border-orange-200';
      case 'shipped': return 'bg-blue-100 text-blue-700 border-blue-200';
      case 'delivered': return 'bg-green-100 text-green-700 border-green-200';
      case 'cancelled by admin':
      case 'cancelled by user': return 'bg-red-100 text-red-700 border-red-200';
      default: return 'bg-slate-100 text-slate-700 border-slate-200';
    }
  }
}
