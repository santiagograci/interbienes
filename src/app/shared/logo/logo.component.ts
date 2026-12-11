import { ChangeDetectionStrategy, Component, Input } from '@angular/core';

/**
 * Logo de Interbienes dibujado con geometría SVG pura.
 *
 * El color lo hereda del contenedor mediante `currentColor`:
 * azul en el header (`.header__logo { color: $primary }`)
 * y blanco en el footer (`.footer__logo { color: $white }`).
 */
@Component({
  selector: 'app-logo',
  standalone: true,
  templateUrl: './logo.component.html',
  styleUrl: './logo.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class LogoComponent {
  /** Oculta la píldora con el eslogan "¡Lo hacemos por ti!". */
  @Input() showSlogan = true;

  /**
   * La píldora ocupa la parte baja del dibujo, así que el `viewBox`
   * se recorta cuando se oculta para que el logo no quede descuadrado.
   */
  get viewBox(): string {
    return this.showSlogan ? '0 0 348 108' : '0 0 348 76';
  }
}
