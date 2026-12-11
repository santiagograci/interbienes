import { ChangeDetectionStrategy, Component, Input, signal } from '@angular/core';

/**
 * Logo oficial de Interbienes.
 *
 * El PNG de wasi.co trae un fondo circular blanco (sin transparencia), así que
 * en el footer se monta sobre una placa clara en lugar de invertirlo con
 * `filter: brightness(0) invert(1)`, que lo convertiría en un disco blanco liso.
 */
@Component({
  selector: 'app-logo',
  standalone: true,
  imports: [],
  templateUrl: './logo.component.html',
  styleUrl: './logo.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class LogoComponent {
  @Input() alt = 'Interbienes, compañía inmobiliaria';

  /** Si el CDN falla se muestra un logotipo tipográfico de respaldo. */
  readonly failed = signal(false);

  onError(): void {
    this.failed.set(true);
  }
}
