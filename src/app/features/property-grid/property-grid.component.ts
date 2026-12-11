import { ChangeDetectionStrategy, Component } from '@angular/core';

import { MOCK_PROPERTIES } from '../../core/data/mock-properties';
import { Property } from '../../core/models/property.model';
import { PropertyCardComponent } from '../property-card/property-card.component';

@Component({
  selector: 'app-property-grid',
  standalone: true,
  imports: [PropertyCardComponent],
  templateUrl: './property-grid.component.html',
  styleUrl: './property-grid.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PropertyGridComponent {
  readonly properties: readonly Property[] = MOCK_PROPERTIES;
}
