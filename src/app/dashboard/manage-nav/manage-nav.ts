import { Component, OnInit, inject, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { NavService } from '../../core/services/nav.service';
import { INavItem } from '../../core/services/models/nav.model';

@Component({
  selector: 'app-manage-nav',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './manage-nav.html',
  styleUrl: './manage-nav.css',
})
export class ManageNav implements OnInit {
  navService = inject(NavService);
  private cdr = inject(ChangeDetectorRef);
  navItems: INavItem[] = [];
  isLoading = true;

  // New item form
  newLabel = '';
  newUrl = '';
  newOrder = 0;
  newIsActive = true;

  // Edit state
  editingId: string | null = null;
  editLabel = '';
  editUrl = '';
  editOrder = 0;
  editIsActive = true;

  ngOnInit(): void {
    this.fetchNavItems();
  }

  fetchNavItems() {
    this.isLoading = true;
    this.navService.getAllNavItems().subscribe({
      next: (res) => {
        this.navItems = res.data;
        this.isLoading = false;
        this.cdr.detectChanges();
      },
      error: (err) => {
        console.error('Error fetching nav items', err);
        this.isLoading = false;
      }
    });
  }

  seedDefaults() {
    this.navService.seedNavItems().subscribe({
      next: () => {
        this.fetchNavItems();
      },
      error: (err) => console.error('Error seeding', err)
    });
  }

  addItem() {
    if (!this.newLabel || !this.newUrl) {
      alert('Please fill in label and URL');
      return;
    }
    this.navService.createNavItem({
      label: this.newLabel,
      url: this.newUrl,
      order: this.newOrder,
      isActive: this.newIsActive
    }).subscribe({
      next: () => {
        this.newLabel = '';
        this.newUrl = '';
        this.newOrder = 0;
        this.newIsActive = true;
        this.fetchNavItems();
      },
      error: (err) => console.error('Error creating nav item', err)
    });
  }

  startEdit(item: INavItem) {
    this.editingId = item._id!;
    this.editLabel = item.label;
    this.editUrl = item.url;
    this.editOrder = item.order;
    this.editIsActive = item.isActive;
  }

  cancelEdit() {
    this.editingId = null;
  }

  saveEdit() {
    if (!this.editingId) return;
    this.navService.updateNavItem(this.editingId, {
      label: this.editLabel,
      url: this.editUrl,
      order: this.editOrder,
      isActive: this.editIsActive
    }).subscribe({
      next: () => {
        this.editingId = null;
        this.fetchNavItems();
      },
      error: (err) => console.error('Error updating nav item', err)
    });
  }

  deleteItem(id: string) {
    if (confirm('Are you sure you want to delete this nav item?')) {
      this.navService.deleteNavItem(id).subscribe({
        next: () => this.fetchNavItems(),
        error: (err) => console.error('Error deleting nav item', err)
      });
    }
  }
}
