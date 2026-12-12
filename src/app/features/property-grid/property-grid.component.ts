import { ChangeDetectionStrategy, Component, Input } from '@angular/core';
import { RouterLink } from '@angular/router';

import { Property } from '../../core/models/property.model';
import { PropertyCardComponent } from '../property-card/property-card.component';

@Component({
  selector: 'app-property-grid',
  standalone: true,
  imports: [RouterLink, PropertyCardComponent],
  templateUrl: './property-grid.component.html',
  styleUrl: './property-grid.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PropertyGridComponent {
  /** Inmuebles a pintar; la portada envía los destacados del servicio. */
  @Input() properties: readonly Property[] = [];
}
