import { Routes } from '@angular/router';

import { adminGuard } from './core/guards/admin.guard';
import { HomeComponent } from './features/home/home.component';

/**
 * Mapa de navegación del portal.
 * La home se carga de forma eager (es la entrada) y el resto con lazy loading.
 * Las rutas de /admin pasan por adminGuard (login simulado).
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
    path: 'admin/login',
    loadComponent: () =>
      import('./features/admin/admin-login/admin-login.component').then(
        (m) => m.AdminLoginComponent,
      ),
    title: 'Acceso administrativo · Interbienes',
  },
  {
    path: 'admin',
    pathMatch: 'full',
    canActivate: [adminGuard],
    loadComponent: () =>
      import('./features/admin/admin-dashboard/admin-dashboard.component').then(
        (m) => m.AdminDashboardComponent,
      ),
    title: 'Panel de administración · Interbienes',
  },
  {
    path: 'admin/nuevo',
    canActivate: [adminGuard],
    loadComponent: () =>
      import('./features/admin/property-form/property-form.component').then(
        (m) => m.PropertyFormComponent,
      ),
    title: 'Nuevo inmueble · Interbienes',
  },
  {
    path: 'admin/editar/:id',
    canActivate: [adminGuard],
    loadComponent: () =>
      import('./features/admin/property-form/property-form.component').then(
        (m) => m.PropertyFormComponent,
      ),
    title: 'Editar inmueble · Interbienes',
  },
  {
    path: '**',
    redirectTo: '',
  },
];
