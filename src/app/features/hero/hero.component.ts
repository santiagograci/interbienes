import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { Router, RouterLink } from '@angular/router';

import { SearchCriteria } from '../../core/models/search-criteria.model';
import { SearchBarComponent } from '../search-bar/search-bar.component';

interface QuickLink {
  readonly label: string;
  readonly path: string;
  readonly location: string;
  readonly type: string;
}

@Component({
  selector: 'app-hero',
  standalone: true,
  imports: [RouterLink, SearchBarComponent],
  templateUrl: './hero.component.html',
  styleUrl: './hero.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HeroComponent {
  private readonly router = inject(Router);

  readonly highlights: readonly string[] = [
    'Sin costo de publicación',
    'Asesoría personalizada',
    'Fotos profesionales incluidas',
  ];

  /** Búsquedas frecuentes (píldoras bajo el buscador). */
  readonly quickLinks: readonly QuickLink[] = [
    { label: 'Casas en Envigado', path: '/comprar', location: 'Envigado', type: 'Casa' },
    {
      label: 'Apartamentos en Poblado',
      path: '/comprar',
      location: 'El Poblado',
      type: 'Apartamento',
    },
    { label: 'Arriendos en Laureles', path: '/arrendar', location: 'Laureles', type: '' },
  ];

  /** Lleva la búsqueda al listado con los filtros como query params. */
  onSearch(criteria: SearchCriteria): void {
    const path =
      criteria.operation === 'Arriendo'
        ? '/arrendar'
        : criteria.operation === 'Comercial'
          ? '/comercial'
          : '/comprar';

    void this.router.navigate([path], {
      queryParams: {
        municipio: criteria.location || null,
        tipo: criteria.type || null,
        codigo: criteria.code || null,
        precio: criteria.price?.id ?? null,
      },
    });
  }
}
