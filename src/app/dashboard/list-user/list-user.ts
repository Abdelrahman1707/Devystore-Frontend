import { ILoginData } from './../../core/services/models/auth.model';
import { IUser } from './../../core/services/models/user.model';
import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { UserService } from '../../core/services/user-service';

import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-list-user',
  imports: [CommonModule],
  templateUrl: './list-user.html',
  styleUrl: './list-user.css',
})
export class ListUser implements OnInit {
constructor(private _userService:UserService, private _cdr:ChangeDetectorRef){}

users:IUser[] = [];

  getAdminCount() {
    return this.users.filter(u => u.role === 'admin').length;
  }

  getDefaultAddress(user: IUser) {
    if (!user.addresses || user.addresses.length === 0) return null;
    return user.addresses.find(a => a.isDefault) || user.addresses[0];
  }
ngOnInit(): void {
  this._userService.getAllUsers().subscribe(res=> {
    this.users = res.data
    console.log(res);
    
    this._cdr.detectChanges();
  })
}
}
