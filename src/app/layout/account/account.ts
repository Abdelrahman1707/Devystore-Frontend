import { Component, OnInit, inject, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { OrderService } from '../../core/services/order.service';
import { IOrder } from '../../core/services/models/product.model';
import { environment } from '../../../enviroments/enviroment';
import { RouterLink } from '@angular/router';
import { UserService } from '../../core/services/user-service';
import { IUser, IAddress } from '../../core/services/models/user.model';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-account',
  standalone: true,
  imports: [CommonModule, RouterLink, FormsModule],
  templateUrl: './account.html',
  styleUrl: './account.css',
})
export class Account implements OnInit {
  userService = inject(UserService);
  orderService = inject(OrderService);
  private cdr = inject(ChangeDetectorRef);
  orders: IOrder[] = [];
  isLoading = true;
  userProfile: IUser | null = null;
  isEditingProfile = false;

  // Edit fields
  editName = '';
  editEmail = '';
  editPhone = '';
  editAddresses: IAddress[] = [];

  // New Address form
  newAddrLabel = '';
  newAddrContent = '';

  staticURL = environment.staticFilesUrl;

  ngOnInit(): void {
    this.fetchOrders();
    this.fetchUserProfile();
  }

  fetchOrders() {
    this.isLoading = true;
    this.orderService.getMyOrders().subscribe({
      next: (res: any) => {
        this.orders = res.data;
        this.isLoading = false;
        this.cdr.detectChanges();
      },
      error: (err: any) => {
        console.error('Error fetching orders', err);
        this.isLoading = false;
      }
    });
  }

  getStatusClass(status: string) {
    switch (status) {
      case 'pending': return 'bg-yellow-500/10 text-yellow-600 border-yellow-200';
      case 'preparing': return 'bg-orange-500/10 text-orange-600 border-orange-200';
      case 'shipped': return 'bg-blue-500/10 text-blue-600 border-blue-200';
      case 'delivered': return 'bg-green-500/10 text-green-600 border-green-200';
      case 'cancelled by admin':
      case 'cancelled by user': return 'bg-red-500/10 text-red-600 border-red-200 shadow-inner';
      default: return 'bg-slate-500/10 text-slate-600 border-slate-200';
    }
  }

  fetchUserProfile() {
    this.userService.getUserProfile().subscribe({
      next: (res: any) => {
        this.userProfile = res.data;
        this.resetEditFields();
        this.cdr.detectChanges();
      },
      error: (err: any) => console.error('Error fetching profile', err)
    });
  }

  resetEditFields() {
    if (this.userProfile) {
      this.editName = this.userProfile.name;
      this.editEmail = this.userProfile.email;
      this.editPhone = this.userProfile.phone || '';
      this.editAddresses = this.userProfile.addresses ? JSON.parse(JSON.stringify(this.userProfile.addresses)) : [];
    }
  }

  addAddress() {
    if (!this.newAddrLabel || !this.newAddrContent) {
      alert('Please fill in both label and address');
      return;
    }
    const isFirst = this.editAddresses.length === 0;
    this.editAddresses.push({
      label: this.newAddrLabel,
      address: this.newAddrContent,
      isDefault: isFirst
    });
    this.newAddrLabel = '';
    this.newAddrContent = '';
  }

  removeAddress(index: number) {
    const wasDefault = this.editAddresses[index].isDefault;
    this.editAddresses.splice(index, 1);
    if (wasDefault && this.editAddresses.length > 0) {
      this.editAddresses[0].isDefault = true;
    }
  }

  setDefaultAddress(index: number) {
    this.editAddresses.forEach((addr, i) => addr.isDefault = i === index);
  }

  toggleEditProfile() {
    this.isEditingProfile = !this.isEditingProfile;
    if (!this.isEditingProfile) {
      this.resetEditFields();
    }
  }

  saveProfile() {
    const updatedData: Partial<IUser> = {
      name: this.editName,
      email: this.editEmail,
      phone: this.editPhone,
      addresses: this.editAddresses
    };

    this.userService.updateUserProfile(updatedData).subscribe({
      next: (res: any) => {
        alert('Profile updated successfully!');
        this.userProfile = res.data;
        this.isEditingProfile = false;
        this.cdr.detectChanges();
      },
      error: (err: any) => {
        console.error('Error updating profile', err);
        alert(err.error?.message || 'Failed to update profile');
      }
    });
  }

  getDefaultAddress() {
    if (!this.userProfile?.addresses || this.userProfile.addresses.length === 0) return null;
    return this.userProfile.addresses.find(a => a.isDefault) || this.userProfile.addresses[0];
  }

  cancelOrder(orderId: string) {
    if (!confirm('Are you sure you want to cancel this order? This action cannot be undone.')) return;

    this.orderService.cancelOrder(orderId).subscribe({
      next: (res: any) => {
        alert('Order cancelled successfully. Items have been returned to stock.');
        this.fetchOrders();
      },
      error: (err: any) => {
        console.error('Cancel order error', err);
        alert(err.error?.message || 'Failed to cancel order. Please try again.');
      }
    });
  }
}
