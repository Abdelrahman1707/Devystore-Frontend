import { Component, OnInit, inject, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { PageService } from '../../core/services/page.service';
import { IPage } from '../../core/services/models/page.model';
import { DomSanitizer, SafeHtml } from '@angular/platform-browser';

@Component({
  selector: 'app-generic-page',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './generic-page.html',
  styleUrl: './generic-page.css',
})
export class GenericPage implements OnInit {
  private route = inject(ActivatedRoute);
  private pageService = inject(PageService);
  private sanitizer = inject(DomSanitizer);
  private cdr = inject(ChangeDetectorRef);

  pageData: IPage | null = null;
  safeContent: SafeHtml | null = null;
  isLoading = true;

  ngOnInit(): void {
    // Determine the slug from the URL path, e.g., '/about' -> 'about'
    this.route.url.subscribe(segments => {
      const slug = segments[0]?.path || 'home';
      this.fetchPage(slug);
    });
  }

  fetchPage(slug: string) {
    this.isLoading = true;
    this.pageService.getPageBySlug(slug).subscribe({
      next: (res) => {
        this.pageData = res.data;
        // Sanitize the HTML so Angular can bind it using [innerHTML]
        this.safeContent = this.sanitizer.bypassSecurityTrustHtml(this.pageData.content);
        this.isLoading = false;
        this.cdr.detectChanges();
      },
      error: (err) => {
        console.error('Error fetching page', err);
        this.isLoading = false;
      }
    });
  }
}
