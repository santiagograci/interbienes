import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';

import { LogoComponent } from '../../shared/logo/logo.component';

interface FooterLink {
  readonly label: string;
  /** Ruta interna: se navega con routerLink. */
  readonly routerLink?: string;
  /** Filtros que viajan como query params a la ruta interna. */
  readonly queryParams?: Record<string, string>;
  /** Enlace externo, teléfono o correo: se usa href. */
  readonly href?: string;
  /** Abre en pestaña nueva (mapas). */
  readonly external?: boolean;
}

interface FooterColumn {
  readonly title: string;
  readonly links: readonly FooterLink[];
}

interface SocialLink {
  readonly id: string;
  readonly label: string;
  readonly href: string;
  readonly path: string;
}

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [RouterLink, LogoComponent],
  templateUrl: './footer.component.html',
  styleUrl: './footer.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class FooterComponent {
  readonly year = new Date().getFullYear();

  /** Datos reales de la compañía. */
  readonly telefonoMovil = '1573243004220';
  readonly telefonoFijo = '+576043221922';
  readonly telefonoFijoLabel = '+57 604 322 1922';
  readonly email = 'inmobiliaria@interbienes.co';
  readonly direccion = 'Carrera 43 A #27 A Sur 86, Centro Ejecutivo La Casona - Oficina 302 - 4';
  readonly ciudad = 'Envigado, Antioquia, Colombia';
  readonly mapsUrl =
    'https://maps.google.com/?q=Carrera+43A+%2327A+Sur+86,+Centro+Ejecutivo+La+Casona,+Envigado,+Antioquia';

  readonly columns: readonly FooterColumn[] = [
    {
      title: 'Inmuebles',
      links: [
        {
          label: 'Casas en Envigado',
          routerLink: '/comprar',
          queryParams: { municipio: 'Envigado', tipo: 'Casa' },
        },
        {
          label: 'Apartamentos en El Poblado',
          routerLink: '/comprar',
          queryParams: { municipio: 'El Poblado', tipo: 'Apartamento' },
        },
        {
          label: 'Arriendos en Laureles',
          routerLink: '/arrendar',
          queryParams: { municipio: 'Laureles' },
        },
        { label: 'Oficinas y locales', routerLink: '/comercial' },
        {
          label: 'Inmuebles en Sabaneta',
          routerLink: '/comprar',
          queryParams: { municipio: 'Sabaneta' },
        },
      ],
    },
    {
      title: 'Compañía',
      links: [
        { label: 'Quiénes somos', routerLink: '/nosotros' },
        { label: 'Consignar inmueble', routerLink: '/consignar' },
        { label: 'Nuestros asesores', routerLink: '/nosotros' },
        { label: 'Pagos en línea', routerLink: '/pagos' },
        { label: 'Contacto y PQRS', routerLink: '/contacto' },
      ],
    },
    {
      title: 'Contacto',
      links: [
        { label: this.direccion, href: this.mapsUrl, external: true },
        { label: this.ciudad, href: this.mapsUrl, external: true },
        { label: this.telefonoMovil, href: `tel:${this.telefonoMovil}` },
        { label: this.telefonoFijoLabel, href: `tel:${this.telefonoFijo}` },
        { label: this.email, href: `mailto:${this.email}` },
      ],
    },
  ];

  readonly socials: readonly SocialLink[] = [
    {
      id: 'instagram',
      label: 'Instagram de Interbienes',
      href: 'https://www.instagram.com/',
      path: 'M12 8.4a3.6 3.6 0 1 0 0 7.2 3.6 3.6 0 0 0 0-7.2Zm0 1.8a1.8 1.8 0 1 1 0 3.6 1.8 1.8 0 0 1 0-3.6ZM16.9 7.3a.95.95 0 1 1 0 1.9.95.95 0 0 1 0-1.9ZM8.2 3.5h7.6a4.7 4.7 0 0 1 4.7 4.7v7.6a4.7 4.7 0 0 1-4.7 4.7H8.2a4.7 4.7 0 0 1-4.7-4.7V8.2a4.7 4.7 0 0 1 4.7-4.7Zm0 1.8a2.9 2.9 0 0 0-2.9 2.9v7.6a2.9 2.9 0 0 0 2.9 2.9h7.6a2.9 2.9 0 0 0 2.9-2.9V8.2a2.9 2.9 0 0 0-2.9-2.9H8.2Z',
    },
    {
      id: 'facebook',
      label: 'Facebook de Interbienes',
      href: 'https://www.facebook.com/',
      path: 'M13.5 21v-7.2h2.4l.4-2.9h-2.8V9.1c0-.8.2-1.4 1.4-1.4h1.5V5.1c-.3 0-1.2-.1-2.2-.1-2.2 0-3.7 1.3-3.7 3.8v2.1H7.9v2.9h2.6V21h3Z',
    },
    {
      id: 'linkedin',
      label: 'LinkedIn de Interbienes',
      href: 'https://www.linkedin.com/',
      path: 'M6.9 8.6H4.2V20h2.7V8.6ZM5.5 4.2a1.6 1.6 0 1 0 0 3.3 1.6 1.6 0 0 0 0-3.3ZM20 13.6c0-3.2-1.7-4.7-4-4.7a3.5 3.5 0 0 0-3.1 1.7V8.6H10.2V20h2.7v-6c0-1.6.8-2.5 2-2.5s1.9.9 1.9 2.5v6H20v-6.4Z',
    },
  ];

  readonly legal: readonly FooterLink[] = [
    { label: 'Políticas de privacidad', routerLink: '/contacto' },
    { label: 'Términos y condiciones', routerLink: '/contacto' },
    { label: 'Tratamiento de datos', routerLink: '/contacto' },
  ];
}
