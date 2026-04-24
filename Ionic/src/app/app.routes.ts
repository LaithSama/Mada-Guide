import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: 'login',
    loadComponent: () => import('./login/login.page').then(m => m.LoginPage)
  },
  {
    path: 'home',
    loadComponent: () => import('./home/home.page').then(m => m.HomePage)
  },
  {
    path: 'plages',
    loadComponent: () => import('./plages/plages.page').then(m => m.PlagesPage)
  },
  {
    path: 'parcs',
    loadComponent: () => import('./parcs/parcs.page').then(m => m.ParcsPage)
  },
  {
    path: 'reservations',
    loadComponent: () => import('./reservations/reservations.page').then(m => m.ReservationsPage)
  },
  {
    path: '',
    redirectTo: 'login',
    pathMatch: 'full'
  }
];