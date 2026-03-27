import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../../enviroments/enviroment';
import { IFAQ } from './models/faq.model';

@Injectable({
  providedIn: 'root'
})
export class FAQService {
  private apiUrl = environment.apiURL + 'faq';

  constructor(private http: HttpClient) {}

  // Public
  getFAQs() {
    return this.http.get<{ data: IFAQ[] }>(this.apiUrl);
  }

  // Admin
  getAllFAQs() {
    return this.http.get<{ data: IFAQ[] }>(`${this.apiUrl}/all`);
  }

  createFAQ(faq: Partial<IFAQ>) {
    return this.http.post<{ message: string; data: IFAQ }>(this.apiUrl, faq);
  }

  updateFAQ(id: string, faq: Partial<IFAQ>) {
    return this.http.put<{ message: string; data: IFAQ }>(`${this.apiUrl}/${id}`, faq);
  }

  deleteFAQ(id: string) {
    return this.http.delete<{ message: string }>(`${this.apiUrl}/${id}`);
  }

  seedFAQs() {
    return this.http.post<{ message: string; data: IFAQ[] }>(`${this.apiUrl}/seed`, {});
  }
}
