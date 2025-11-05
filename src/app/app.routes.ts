import { Routes } from '@angular/router';
import { authGuard } from './guards/auth.guard';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'login',
    pathMatch: 'full',
  },
  {
    path: 'login',
    loadComponent: () => import('./pages/login/login.page').then(m => m.LoginPage)
  },
  {
    path: 'register',
    loadComponent: () => import('./pages/register/register.page').then(m => m.RegisterPage)
  },
  {
    path: 'dashboard',
    loadComponent: () => import('./pages/dashboard/dashboard.page').then(m => m.DashboardPage),
    canActivate: [authGuard]
  },
  {
    path: 'products',
    loadComponent: () => import('./pages/products/products.page').then(m => m.ProductsPage),
    canActivate: [authGuard]
  },
  {
    path: 'products/form',
    loadComponent: () => import('./pages/products/product-form.page').then(m => m.ProductFormPage),
    canActivate: [authGuard]
  },
  {
    path: 'products/form/:id',
    loadComponent: () => import('./pages/products/product-form.page').then(m => m.ProductFormPage),
    canActivate: [authGuard]
  },
  {
    path: 'clients',
    loadComponent: () => import('./pages/clients/clients.page').then(m => m.ClientsPage),
    canActivate: [authGuard]
  },
  {
    path: 'clients/form',
    loadComponent: () => import('./pages/clients/client-form.page').then(m => m.ClientFormPage),
    canActivate: [authGuard]
  },
  {
    path: 'clients/form/:id',
    loadComponent: () => import('./pages/clients/client-form.page').then(m => m.ClientFormPage),
    canActivate: [authGuard]
  },
  {
    path: '**',
    redirectTo: 'login'
  }
];
