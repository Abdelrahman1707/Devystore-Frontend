import { Component, OnInit, inject, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { FAQService } from '../../core/services/faq.service';
import { IFAQ } from '../../core/services/models/faq.model';

@Component({
  selector: 'app-manage-faq',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './manage-faq.html',
  styleUrl: './manage-faq.css',
})
export class ManageFAQ implements OnInit {
  faqService = inject(FAQService);
  private cdr = inject(ChangeDetectorRef);
  faqs: IFAQ[] = [];
  isLoading = true;

  // New FAQ form
  newQuestion = '';
  newAnswer = '';
  newOrder = 0;

  // Edit state
  editingId: string | null = null;
  editQuestion = '';
  editAnswer = '';
  editOrder = 0;
  editIsActive = true;

  ngOnInit(): void {
    this.fetchFAQs();
  }

  fetchFAQs() {
    this.isLoading = true;
    this.faqService.getAllFAQs().subscribe({
      next: (res) => {
        this.faqs = res.data;
        this.isLoading = false;
        this.cdr.detectChanges();
      },
      error: (err) => {
        console.error('Error fetching FAQs', err);
        this.isLoading = false;
      }
    });
  }

  seedDefaults() {
    this.faqService.seedFAQs().subscribe({
      next: () => {
        alert('Default FAQs loaded');
        this.fetchFAQs();
      },
      error: (err) => console.error('Error seeding FAQs', err)
    });
  }

  addFAQ() {
    if (!this.newQuestion || !this.newAnswer) {
      alert('Please fill in both question and answer');
      return;
    }
    this.faqService.createFAQ({
      question: this.newQuestion,
      answer: this.newAnswer,
      order: this.newOrder,
      isActive: true
    }).subscribe({
      next: () => {
        this.newQuestion = '';
        this.newAnswer = '';
        this.newOrder = 0;
        this.fetchFAQs();
      },
      error: (err) => console.error('Error creating FAQ', err)
    });
  }

  startEdit(faq: IFAQ) {
    this.editingId = faq._id!;
    this.editQuestion = faq.question;
    this.editAnswer = faq.answer;
    this.editOrder = faq.order;
    this.editIsActive = faq.isActive;
  }

  cancelEdit() {
    this.editingId = null;
  }

  saveEdit() {
    if (!this.editingId) return;
    this.faqService.updateFAQ(this.editingId, {
      question: this.editQuestion,
      answer: this.editAnswer,
      order: this.editOrder,
      isActive: this.editIsActive
    }).subscribe({
      next: () => {
        this.editingId = null;
        this.fetchFAQs();
      },
      error: (err) => console.error('Error updating FAQ', err)
    });
  }

  deleteFAQ(id: string) {
    if (confirm('Are you sure you want to delete this FAQ?')) {
      this.faqService.deleteFAQ(id).subscribe({
        next: () => this.fetchFAQs(),
        error: (err) => console.error('Error deleting FAQ', err)
      });
    }
  }
}
