import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { ILoginData, ILoginRes, ITokenData, IRegisterData } from '../models/auth.model';
import { environment } from '../../../../enviroments/enviroment';
import { BehaviorSubject, tap } from 'rxjs';
import { jwtDecode } from 'jwt-decode';
import { Router } from '@angular/router';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  private authData = new BehaviorSubject<ITokenData | null>(null);
  isValidTokenExp(exp: number){
    const expDate = exp * 1000;
    return Date.now() < expDate;
  }
  isLoggedIn() {
    const token = this.getToken();
    if (token) {
      const decoded = this.decodeToken(token);
      return this.isValidTokenExp(decoded.exp);
    }
    return false;
  }
  isLoggedInWithRole(role: string) {
    const token = this.getToken();
    if (token) {
      const decoded = this.decodeToken(token);
     if(this.isValidTokenExp(decoded.exp) && decoded.role === role) {
        return true;
      }
    }
    return false;
  }
  private apiUrl = environment.apiURL + 'auth';
  private tokenKey = 'token';

  constructor(private _httpClient: HttpClient, private _router: Router) {
    this.loadStoredToken();
  }

  getAuthData() {
    return this.authData.asObservable();
  }
  authInit() {
   const token = this.getToken();
   if(token){
    const decode = this.decodeToken(token);
    this.authData.next(decode);
  }
  }

  login(data: ILoginData) {
    return this._httpClient.post<ILoginRes>(`${this.apiUrl}/login`, data).pipe(
      tap(res => {
        this.storeToken(res.token);
        const decode = this.decodeToken(res.token);
        this.authData.next(decode);

        if (decode.role === 'admin') {
          this._router.navigate(['/dashboard']);
        } else {
          this._router.navigate(['/home']);
        }
      })
    );
  }

  register(data: IRegisterData) {
    return this._httpClient.post<ILoginRes>(`${this.apiUrl}/register`, data).pipe(
      tap(res => {
        this.storeToken(res.token);
        const decode = this.decodeToken(res.token);
        this.authData.next(decode);
        this._router.navigate(['/home']);
      })
    );
  }

  logout() {
    this.removeToken();
    this.authData.next(null);
    this._router.navigate(['/login']);
  }

  private loadStoredToken() {
    const token = localStorage.getItem(this.tokenKey);
    if (!token) {
      return;
    }

    try {
      const decoded = this.decodeToken(token);
      this.authData.next(decoded);
    } catch {
      this.removeToken();
    }
  }

  private decodeToken(token: string) {
    return jwtDecode<ITokenData>(token);
  }

  private storeToken(token: string) {
    localStorage.setItem(this.tokenKey, token);
  }

  private removeToken() {
    localStorage.removeItem(this.tokenKey);
  }
   getToken() {
   return localStorage.getItem(this.tokenKey)
  }
}


