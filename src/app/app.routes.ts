import { Routes } from '@angular/router';
import { AuthGuard } from './guards/auth.guard';

export const routes: Routes = [
  { path: '', redirectTo: 'home', pathMatch: 'full' },
  { path: 'home', loadComponent: () => import('./pages/home/home.page').then(m => m.HomePage) },
  { path: 'scan', loadComponent: () => import('./pages/scan/scan.page').then(m => m.ScanPage) },
  { path: 'login', loadComponent: () => import('./pages/login/login.page').then(m => m.LoginPage) },
  { path: 'menu', canActivate: [AuthGuard], loadComponent: () => import('./pages/menu/menu.page').then(m => m.MenuPage) },
  { path: 'product-detail', canActivate: [AuthGuard], loadComponent: () => import('./pages/product-detail/product-detail.page').then(m => m.ProductDetailPage) },
  { path: 'cart', canActivate: [AuthGuard], loadComponent: () => import('./pages/cart/cart.page').then(m => m.CartPage) },
  { path: 'profile', canActivate: [AuthGuard], loadComponent: () => import('./pages/profile/profile.page').then(m => m.ProfilePage) },

];
