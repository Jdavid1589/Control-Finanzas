import { Route, Routes } from '@angular/router';


// Extensión del tipo Route para manejar Icon
export interface CustomRoute extends Route {
  icon?: string; // Propiedad opcional
}

export const routes: Routes = [

  {
    path: 'home',
    title: 'Bienvenido',
    loadComponent: () => import('./home/home.component'),
  },
  {
    path: 'dashboard',
    title: 'Dasboard',
    loadComponent: () => import('./shared/dashboard/dashboard.component'),
  },
  {
    path: 'ingresos',
    title: 'Ingresos',
    loadComponent: () => import('./finanzas/components/ingresos/ingresos.component'),
  },
  {
    path: 'gastos',
    title: 'Gastos',
    loadComponent: () => import('./finanzas/components/gastos/gastos.component'),
  },

  /* ------------- */
  {
    path: '',
    redirectTo: 'home',
    pathMatch: 'full',

  },

  {
    path: '',
    redirectTo: 'home',
    pathMatch: 'full',
  },
];

/* Rutas Opcionales */
/* {
      path: 'Dashboard',
      title: 'Dashboard',
      loadComponent: () => import('./components/dashboard.component'),
    children: [
      {
        path: 'product',
        title: 'Productos',
        loadComponent: () => import('./components/Product/product.component'),
      },
      {
        path: 'card',
        title: 'Tarjetas',
        loadComponent: () => import('./shared/card/card.component'),
      },

      {
        path: '',
        redirectTo: '/Dashboard',
        pathMatch: 'full'
      }
    ],

  },

  {
    path: '**',
    redirectTo: '/Dashboard'
  },
]; */

