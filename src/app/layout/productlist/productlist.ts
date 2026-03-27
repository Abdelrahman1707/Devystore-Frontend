import { Component, OnInit, inject, ChangeDetectorRef } from '@angular/core';
import { ProductService } from '../../core/services/product-service/product-service';
import { IProduct } from '../../core/services/models/product.model';
import { Product } from './product/product';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-productlist',
  standalone: true,
  imports: [Product, CommonModule],
  templateUrl: './productlist.html',
  styleUrls: ['./productlist.css']
})
export class Productlist implements OnInit {
  private _productService = inject(ProductService);
  private _cdr = inject(ChangeDetectorRef);
  
  products: IProduct[] = [];
  currentPage = 1;
  totalPages = 0;
  itemsPerPage = 12;

  ngOnInit(): void {
    this.loadProducts();
  }

  loadProducts(): void {
    this._productService.getPaginatedProducts(this.currentPage, this.itemsPerPage).subscribe({
      next: (res) => {
        this.products = res.data;
        this.totalPages = res.totalPages;
        this._cdr.detectChanges();
      },
      error: (err) => console.log(err)
    });
  }

  onPageChange(page: number) {
    if (page >= 1 && page <= this.totalPages) {
      this.currentPage = page;
      this.loadProducts();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }

  getPagesArray(): number[] {
    return Array.from({ length: this.totalPages }, (_, i) => i + 1);
  }

  onSort(event: any) {
    const value = event.target.value;
    const currentProducts = [...this.products];

    if (value === 'Price: Low to High') {
      currentProducts.sort((a, b) => a.price - b.price);
      this.products = currentProducts;
    } else if (value === 'Price: High to Low') {
      currentProducts.sort((a, b) => b.price - a.price);
      this.products = currentProducts;
    } else {
      this.loadProducts();
    }
  }
}