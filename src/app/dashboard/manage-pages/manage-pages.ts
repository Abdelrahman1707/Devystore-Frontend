import { Component, OnInit, inject, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { PageService } from '../../core/services/page.service';
import { IPage } from '../../core/services/models/page.model';

@Component({
  selector: 'app-manage-pages',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './manage-pages.html',
  styleUrl: './manage-pages.css',
})
export class ManagePages implements OnInit {
  pageService = inject(PageService);
  private cdr = inject(ChangeDetectorRef);
  pages: IPage[] = [];
  isLoading = true;

  // Edit State
  editingId: string | null = null;
  editTitle = '';
  editContent = '';

  ngOnInit(): void {
    this.fetchPages();
  }

  fetchPages() {
    this.isLoading = true;
    this.pageService.getAllPages().subscribe({
      next: (res) => {
        this.pages = res.data;
        this.isLoading = false;
        this.cdr.detectChanges();
      },
      error: (err) => {
        console.error('Error fetching pages', err);
        this.isLoading = false;
      }
    });
  }

  seedDefaults() {
    this.pageService.seedPages().subscribe({
      next: () => {
        alert('Default pages seeded');
        this.fetchPages();
      },
      error: (err) => console.error('Error seeding pages', err)
    });
  }

  startEdit(page: IPage) {
    this.editingId = page._id!;
    this.editTitle = page.title;
    this.editContent = page.content;
  }

  cancelEdit() {
    this.editingId = null;
  }

  saveEdit() {
    if (!this.editingId) return;
    this.pageService.updatePage(this.editingId, {
      title: this.editTitle,
      content: this.editContent
    }).subscribe({
      next: () => {
        alert('Page updated successfully');
        this.editingId = null;
        this.fetchPages();
      },
      error: (err) => console.error('Error updating page', err)
    });
  }
}
