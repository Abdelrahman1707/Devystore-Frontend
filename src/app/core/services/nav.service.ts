import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../../enviroments/enviroment';
import { INavItem } from './models/nav.model';

@Injectable({
  providedIn: 'root'
})
export class NavService {
  private apiUrl = environment.apiURL + 'nav';

  constructor(private http: HttpClient) {}

  // Public: get active nav items
  getNavItems() {
    return this.http.get<{ data: INavItem[] }>(this.apiUrl);
  }

  // Admin: get ALL nav items (including inactive)
  getAllNavItems() {
    return this.http.get<{ data: INavItem[] }>(`${this.apiUrl}/all`);
  }

  // Admin: create a nav item
  createNavItem(item: Partial<INavItem>) {
    return this.http.post<{ message: string; data: INavItem }>(this.apiUrl, item);
  }

  // Admin: update a nav item
  updateNavItem(id: string, item: Partial<INavItem>) {
    return this.http.put<{ message: string; data: INavItem }>(`${this.apiUrl}/${id}`, item);
  }

  // Admin: delete a nav item
  deleteNavItem(id: string) {
    return this.http.delete<{ message: string }>(`${this.apiUrl}/${id}`);
  }

  // Admin: seed default nav items
  seedNavItems() {
    return this.http.post<{ message: string; data: INavItem[] }>(`${this.apiUrl}/seed`, {});
  }
}
