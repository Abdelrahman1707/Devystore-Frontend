import { Component, OnInit } from '@angular/core';
import { RouterLink, RouterLinkActive } from "@angular/router";
import { AuthService } from '../../../core/services/auth-service/auth-service';
import { ITokenData } from '../../../core/services/models/auth.model';
import { CartService } from '../../../core/services/cart.service';
import { NavService } from '../../../core/services/nav.service';
import { INavItem } from '../../../core/services/models/nav.model';

@Component({
  selector: 'app-header',
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './header.html',
  styleUrl: './header.css',
})
export class Header implements OnInit {
  constructor(
    private _authService: AuthService,
    public cartService: CartService,
    private _navService: NavService
  ) {}

  userData: ITokenData | null = null;

  // Start with defaults so the header always has links
  navItems: INavItem[] = [
    { label: 'Products', url: '/product-list', order: 1, isActive: true },
    { label: 'Account', url: '/account', order: 2, isActive: true },
    { label: 'About', url: '/about', order: 3, isActive: true },
    { label: 'Contact', url: '/contact', order: 4, isActive: true },
    { label: 'FAQ', url: '/faq', order: 5, isActive: true },
    { label: 'Cart', url: '/cart', order: 6, isActive: true }
  ];

  ngOnInit(): void {
    this._authService.getAuthData().subscribe(data => {
      this.userData = data;
    });

    // Try to load from API — only override if we get data back
    this._navService.getNavItems().subscribe({
      next: (res) => {
        if (res.data && res.data.length > 0) {
          this.navItems = res.data;
        }
      },
      error: (err) => {
        console.error('Error loading nav items', err);
        // Keep defaults — no action needed
      }
    });
  }

  logout() {
    this._authService.logout();
  }
}

