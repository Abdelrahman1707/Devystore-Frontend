import { Component, OnInit, inject, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ProductService } from '../../core/services/product-service/product-service';
import { IProduct } from '../../core/services/models/product.model';
import { RouterLink } from '@angular/router';
import { environment } from '../../../enviroments/enviroment';

@Component({
  selector: 'app-list-products',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './list-products.html',
  styleUrl: './list-products.css',
})
export class ListProducts implements OnInit {
  private productService = inject(ProductService);
  private cdr = inject(ChangeDetectorRef);
  products: IProduct[] = [];
  currentPage = 1;
  totalPages = 0;
  itemsPerPage = 10;
  isLoading = true;
  staticURL = environment.staticFilesUrl;

  ngOnInit(): void {
    this.fetchProducts();
  }

  fetchProducts() {
    this.isLoading = true;
    this.productService.getPaginatedProducts(this.currentPage, this.itemsPerPage).subscribe({
      next: (res) => {
        this.products = res.data;
        this.totalPages = res.totalPages;
        this.isLoading = false;
        this.cdr.detectChanges();
      },
      error: (err) => {
        console.error('Error fetching products', err);
        this.isLoading = false;
        this.cdr.detectChanges();
      }
    });
  }

  onPageChange(page: number) {
    if (page >= 1 && page <= this.totalPages) {
      this.currentPage = page;
      this.fetchProducts();
    }
  }

  getPagesArray(): number[] {
    return Array.from({ length: this.totalPages }, (_, i) => i + 1);
  }

  getProductImage(imgURL: string): string {
    if (!imgURL) return 'assets/placeholder-product.png';
    return imgURL.startsWith('http') ? imgURL : this.staticURL + imgURL;
  }

  deleteProduct(id: string) {
    if (confirm('Are you sure you want to delete this product?')) {
      this.productService.deleteProduct(id).subscribe({
        next: () => {
          alert('Product deleted');
          this.fetchProducts();
        },
        error: (err) => console.error('Error deleting product', err)
      });
    }
  }
}
