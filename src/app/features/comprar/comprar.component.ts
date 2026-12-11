import { ChangeDetectionStrategy, Component } from '@angular/core';

import { ListingPageComponent } from '../listing/listing-page.component';

@Component({
  selector: 'app-comprar',
  standalone: true,
  imports: [ListingPageComponent],
  templateUrl: './comprar.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ComprarComponent {}
