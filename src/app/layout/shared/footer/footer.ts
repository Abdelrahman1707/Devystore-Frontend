import { Component, OnInit, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { NavService } from '../../../core/services/nav.service';
import { INavItem } from '../../../core/services/models/nav.model';

@Component({
  selector: 'app-footer',
  imports: [RouterLink],
  templateUrl: './footer.html',
  styleUrl: './footer.css',
})
export class Footer implements OnInit {
  private navService = inject(NavService);

  navItems: INavItem[] = [
    { label: 'Products', url: '/product-list', order: 1, isActive: true },
    { label: 'Account', url: '/account', order: 2, isActive: true },
    { label: 'About', url: '/about', order: 3, isActive: true },
    { label: 'Contact', url: '/contact', order: 4, isActive: true },
    { label: 'FAQ', url: '/faq', order: 5, isActive: true },
    { label: 'Cart', url: '/cart', order: 6, isActive: true }
  ];

  ngOnInit(): void {
    this.navService.getNavItems().subscribe({
      next: (res) => {
        if (res.data && res.data.length > 0) {
          this.navItems = res.data;
        }
      },
      error: () => {
        // Keep defaults
      }
    });
  }
}
