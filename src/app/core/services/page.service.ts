import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../../enviroments/enviroment';
import { IPage } from './models/page.model';

@Injectable({
  providedIn: 'root'
})
export class PageService {
  private apiUrl = environment.apiURL + 'pages';

  constructor(private http: HttpClient) {}

  // Public: Get page by slug (e.g. 'about', 'contact')
  getPageBySlug(slug: string) {
    return this.http.get<{ data: IPage }>(`${this.apiUrl}/${slug}`);
  }

  // Admin: Get all pages
  getAllPages() {
    return this.http.get<{ data: IPage[] }>(this.apiUrl);
  }

  // Admin: Update a page
  updatePage(id: string, pageData: Partial<IPage>) {
    return this.http.put<{ message: string; data: IPage }>(`${this.apiUrl}/${id}`, pageData);
  }

  // Admin: Seed defaults
  seedPages() {
    return this.http.post<{ message: string; data: IPage[] }>(`${this.apiUrl}/seed`, {});
  }
}
