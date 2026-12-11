import { ChangeDetectionStrategy, Component } from '@angular/core';

import { ListingPageComponent } from '../listing/listing-page.component';

@Component({
  selector: 'app-comercial',
  standalone: true,
  imports: [ListingPageComponent],
  templateUrl: './comercial.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ComercialComponent {}
