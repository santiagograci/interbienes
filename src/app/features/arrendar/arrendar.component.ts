import { ChangeDetectionStrategy, Component } from '@angular/core';

import { ListingPageComponent } from '../listing/listing-page.component';

@Component({
  selector: 'app-arrendar',
  standalone: true,
  imports: [ListingPageComponent],
  templateUrl: './arrendar.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ArrendarComponent {}
