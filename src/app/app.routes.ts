import { Routes } from '@angular/router';
import { Layout } from './layout/layout';
import { Home, Home as LayoutHome } from './layout/home/home';

import { Account } from './layout/account/account';
import { Dashboard } from './dashboard/dashboard';
import { Addproduct } from './dashboard/addproduct/addproduct';
import { Productlist } from './layout/productlist/productlist';
import { Login } from './login/login';
import { NotFound } from './not-found/not-found';
import { Productdetails } from './layout/productdetails/productdetails';
import { Cart } from './layout/cart/cart';
import { ListUser } from './dashboard/list-user/list-user';
import { ListOrders } from './dashboard/list-orders/list-orders';
import { ListProducts } from './dashboard/list-products/list-products';
import { authGuard } from './core/guards/auth-guard';
import { adminGuard } from './core/guards/admin-guard';
import { ManagePages } from './dashboard/manage-pages/manage-pages';
import { ManageFAQ } from './dashboard/manage-faq/manage-faq';
import { GenericPage } from './layout/generic-page/generic-page';
import { FaqPage } from './layout/faq-page/faq-page';

export const routes: Routes = [
    {path: '', component:Layout, children:[{
        path: '', redirectTo: 'home', pathMatch: 'full'},
        {path:'home', component:LayoutHome},
        {path:'product-list', component: Productlist},
        {path:'account', component:Account,canActivate:[authGuard]},
        {path: 'product-details/:slug', component: Productdetails},
        {path: 'cart', component: Cart},
        {path: 'about', component: GenericPage},
        {path: 'contact', component: GenericPage},
        {path: 'faq', component: FaqPage},
        {path: 'login', component: Login}
    ]},
    {path: 'dashboard', component:Dashboard, canActivate: [adminGuard], children: [
        {path: '', redirectTo: 'home', pathMatch: 'full'},
        {path: 'home', component:Home},
        {path: 'add-product', component:Addproduct},
        {path: 'edit-product/:slug', component:Addproduct},
        {path: 'product-list', component:ListProducts},
        {path: 'user-list', component:ListUser},
        {path: 'order-list', component:ListOrders},
        {path: 'manage-pages', component:ManagePages},
        {path: 'manage-faq', component:ManageFAQ}
    ]},
    {path: '**', component: NotFound}
];
