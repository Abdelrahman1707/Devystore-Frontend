import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from '../../../enviroments/enviroment';
import { IUser, IUsersRes } from './models/user.model';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class UserService {
  constructor(private _http:HttpClient){}
  private apiURL = environment.apiURL + 'user';

  getAllUsers() {
    return this._http.get<IUsersRes>(this.apiURL);
  }

  getUserProfile() {
    return this._http.get<{ data: IUser }>(`${this.apiURL}/profile`);
  }

  updateUserProfile(userData: Partial<IUser>) {
    return this._http.patch<{ message: string; data: IUser }>(`${this.apiURL}/profile`, userData);
  }
}
