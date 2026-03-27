import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { IProduct } from '../../core/services/models/product.model';
import { ProductService } from '../../core/services/product-service/product-service';
import { environment } from '../../../enviroments/enviroment';
import { map, Observable } from 'rxjs';
import { AsyncPipe, DecimalPipe, CommonModule } from '@angular/common';
import { ChangeDetectorRef } from '@angular/core';
import { Product } from '../productlist/product/product';
import { CartService } from '../../core/services/cart.service';

@Component({
  selector: 'app-productdetails',
  imports: [Product, RouterLink, DecimalPipe, CommonModule],
  templateUrl: './productdetails.html',
  styleUrls:['./productdetails.css'],
})
export class Productdetails implements OnInit{
constructor(private _activeRoute: ActivatedRoute, private _productService: ProductService,
private _cdr:ChangeDetectorRef, private _cartService: CartService) {}

  addToCart(product: IProduct) {
    this._cartService.addToCart(product, this.quantity);
    this.quantity = 1;
  }

  increment() {
    if (this.quantity < this.myProduct.stock) {
      this.quantity++;
    }
  }

  decrement() {
    if (this.quantity > 1) {
      this.quantity--;
    }
  }
myProduct!:IProduct;
slug='';
staticLink = environment.staticFilesUrl
products!:IProduct[];
  quantity = 1;
  ngOnInit(): void {

    this._activeRoute.paramMap.subscribe(paramMap => {

      this.slug = paramMap.get('slug')!;
      this._productService.getProductDetails(this.slug).subscribe(res => {

        this.myProduct = res.data;

        this._productService.getRelatedProducts(this.slug).subscribe(productsRes => {

          this.products = productsRes.data;
          this._cdr.detectChanges();
        });

      });

  })}}
