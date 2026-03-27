import { Component, OnInit, inject, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FAQService } from '../../core/services/faq.service';
import { IFAQ } from '../../core/services/models/faq.model';

@Component({
  selector: 'app-faq-page',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './faq-page.html',
  styleUrl: './faq-page.css',
})
export class FaqPage implements OnInit {
  private faqService = inject(FAQService);
  private cdr = inject(ChangeDetectorRef);
  faqs: IFAQ[] = [];
  isLoading = true;
  openIndex: number | null = null;

  ngOnInit(): void {
    this.faqService.getFAQs().subscribe({
      next: (res) => {
        this.faqs = res.data;
        this.isLoading = false;
        this.cdr.detectChanges();
      },
      error: (err) => {
        console.error('Error loading FAQs', err);
        this.isLoading = false;
      }
    });
  }

  toggle(index: number) {
    this.openIndex = this.openIndex === index ? null : index;
  }
}
