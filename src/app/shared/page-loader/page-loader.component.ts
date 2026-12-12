import { ChangeDetectionStrategy, Component, Input } from '@angular/core';

import { LogoComponent } from '../logo/logo.component';

export type LoaderType = 'logo' | 'arrendar' | 'comprar' | 'pagos' | 'consignar';

/** Pantalla de carga temática con animación propia por tipo. */
@Component({
  selector: 'app-page-loader',
  standalone: true,
  imports: [LogoComponent],
  templateUrl: './page-loader.component.html',
  styleUrl: './page-loader.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PageLoaderComponent {
  @Input() type: LoaderType = 'logo';

  /** Permite sobrescribir el texto por defecto. */
  @Input() label = '';

  get message(): string {
    if (this.label) {
      return this.label;
    }

    switch (this.type) {
      case 'arrendar':
        return 'Abriendo puertas a tu nuevo hogar…';
      case 'comprar':
        return 'Construyendo las mejores opciones…';
      case 'pagos':
        return 'Conectando con la pasarela segura…';
      case 'consignar':
        return 'Preparando la entrega de llaves…';
      default:
        return 'Cargando Interbienes…';
    }
  }
}
