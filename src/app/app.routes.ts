import { Routes } from '@angular/router';

import { HomeComponent } from './features/home/home.component';

/**
 * Mapa de navegación del portal.
 * La home se carga de forma eager (es la entrada) y el resto con lazy loading.
 */
export const routes: Routes = [
  {
    path: '',
    component: HomeComponent,
    title: 'Interbienes · Compañía Inmobiliaria',
  },
  {
    path: 'comprar',
    loadComponent: () =>
      import('./features/comprar/comprar.component').then((m) => m.ComprarComponent),
    title: 'Inmuebles en venta · Interbienes',
  },
  {
    path: 'arrendar',
    loadComponent: () =>
      import('./features/arrendar/arrendar.component').then((m) => m.ArrendarComponent),
    title: 'Inmuebles en arriendo · Interbienes',
  },
  {
    path: 'comercial',
    loadComponent: () =>
      import('./features/comercial/comercial.component').then((m) => m.ComercialComponent),
    title: 'Oficinas y locales · Interbienes',
  },
  {
    path: 'propiedad/:id',
    loadComponent: () =>
      import('./features/property-detail/property-detail.component').then(
        (m) => m.PropertyDetailComponent,
      ),
    title: 'Detalle del inmueble · Interbienes',
  },
  {
    path: 'consignar',
    loadComponent: () =>
      import('./features/consignar/consignar.component').then((m) => m.ConsignarComponent),
    title: 'Consigna tu inmueble · Interbienes',
  },
  {
    path: 'nosotros',
    loadComponent: () =>
      import('./features/nosotros/nosotros.component').then((m) => m.NosotrosComponent),
    title: 'Quiénes somos · Interbienes',
  },
  {
    path: 'contacto',
    loadComponent: () =>
      import('./features/contacto/contacto.component').then((m) => m.ContactoComponent),
    title: 'Contacto y PQRS · Interbienes',
  },
  {
    path: 'pagos',
    loadComponent: () => import('./features/pagos/pagos.component').then((m) => m.PagosComponent),
    title: 'Pagos en línea · Interbienes',
  },
  {
    path: '**',
    redirectTo: '',
  },
];
