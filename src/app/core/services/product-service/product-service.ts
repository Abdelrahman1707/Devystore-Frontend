import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { IProduct, IProductRes, IProductsRes, IPaginatedProductsRes } from '../models/product.model';
import { environment } from '../../../../enviroments/enviroment';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ProductService {
  constructor(private _http: HttpClient) {}
  apiURL = environment.apiURL + 'products/';

  getProducts(): Observable<IProductsRes> {
    return this._http.get<IProductsRes>(this.apiURL);
  }

  getPaginatedProducts(page: number = 1, limit: number = 10): Observable<IPaginatedProductsRes> {
    return this._http.get<IPaginatedProductsRes>(`${this.apiURL}paginated?page=${page}&limit=${limit}`);
  }

  getProductDetails(slug: string): Observable<IProductRes> {
    return this._http.get<IProductRes>(this.apiURL + slug);
  }

  getRelatedProducts(slug: string): Observable<IProductsRes> {
    return this._http.get<IProductsRes>(this.apiURL + 'related/' + slug);
  }

  addProduct(formData: FormData): Observable<any> {
    return this._http.post<any>(this.apiURL, formData);
  }

  updateProduct(id: string, formData: FormData): Observable<any> {
    return this._http.patch<any>(this.apiURL + id, formData);
  }

  deleteProduct(id: string): Observable<any> {
    return this._http.delete<any>(this.apiURL + id);
  }
}