import { Component, Input, inject } from '@angular/core';
import { IProduct } from '../../../core/services/models/product.model';
import { environment } from '../../../../enviroments/enviroment';
import { RouterLink } from "@angular/router";
import { CartService } from '../../../core/services/cart.service';
import { DecimalPipe } from '@angular/common';

@Component({
  selector: 'app-product',
  standalone: true,
  imports: [RouterLink, DecimalPipe],
  templateUrl: './product.html',
  styleUrl: './product.css',
})
export class Product {
  @Input() myProduct!:IProduct;
  staticURL = environment.staticFilesUrl;
  cartService = inject(CartService);

  getProductImage(): string {
    if (!this.myProduct.imgURL) return 'assets/placeholder-product.png';
    return this.myProduct.imgURL.startsWith('http') 
      ? this.myProduct.imgURL 
      : this.staticURL + this.myProduct.imgURL;
  }

  addToCart() {
    this.cartService.addToCart(this.myProduct);
  }
}
