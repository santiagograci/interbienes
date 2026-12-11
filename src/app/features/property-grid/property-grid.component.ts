import { ChangeDetectionStrategy, Component, Input } from '@angular/core';
import { RouterLink } from '@angular/router';

import { MOCK_PROPERTIES } from '../../core/data/mock-properties';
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
  /** Inmuebles a pintar; por defecto, el inventario completo. */
  @Input() properties: readonly Property[] = MOCK_PROPERTIES;
}
