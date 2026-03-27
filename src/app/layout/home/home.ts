import { Component, OnInit, inject, ChangeDetectorRef } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ProductService } from '../../core/services/product-service/product-service';
import { IProduct } from '../../core/services/models/product.model';
import { Product } from '../productlist/product/product';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [RouterLink, Product, CommonModule],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home implements OnInit {
  private productService = inject(ProductService);
  private cdr = inject(ChangeDetectorRef);
  
  frequentlyBought: IProduct[] = [];
  allProducts: IProduct[] = [];
  
  frequentlyBoughtPage = 1;
  frequentlyBoughtTotalPages = 0;
  frequentlyBoughtLimit = 4;

  currentPage = 1;
  totalPages = 0;
  itemsPerPage = 12;
  
  isLoading = true;
  isFrequentlyLoading = true;

  ngOnInit(): void {
    this.loadFrequentlyBought();
    this.loadAllProducts();
  }

  loadFrequentlyBought() {
    this.isFrequentlyLoading = true;
    this.productService.getPaginatedProducts(this.frequentlyBoughtPage, this.frequentlyBoughtLimit).subscribe({
      next: (res) => {
        this.frequentlyBought = res.data;
        this.frequentlyBoughtTotalPages = res.totalPages;
        this.isFrequentlyLoading = false;
        this.cdr.detectChanges();
      },
      error: (err) => {
        console.error('Error fetching frequently bought products', err);
        this.isFrequentlyLoading = false;
      }
    });
  }

  loadAllProducts() {
    this.isLoading = true;
    this.productService.getPaginatedProducts(this.currentPage, this.itemsPerPage).subscribe({
      next: (res) => {
        this.allProducts = res.data;
        this.totalPages = res.totalPages;
        this.isLoading = false;
        this.cdr.detectChanges();
      },
      error: (err) => {
        console.error('Error fetching products', err);
        this.isLoading = false;
      }
    });
  }

  onPageChange(page: number) {
    if (page >= 1 && page <= this.totalPages) {
      this.currentPage = page;
      this.loadAllProducts();
      this.scrollToSection('all-products-section');
    }
  }

  onFrequentlyBoughtPageChange(page: number) {
    if (page >= 1 && page <= this.frequentlyBoughtTotalPages) {
      this.frequentlyBoughtPage = page;
      this.loadFrequentlyBought();
      this.scrollToSection('frequently-bought-section');
    }
  }

  private scrollToSection(sectionId: string) {
    const element = document.getElementById(sectionId);
    if (element) {
      const headerOffset = 100;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  }

  getPagesArray(total: number): number[] {
    return Array.from({ length: total }, (_, i) => i + 1);
  }
}
