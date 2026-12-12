import { ChangeDetectionStrategy, Component, OnInit, signal } from '@angular/core';

import { PageLoaderComponent } from '../../shared/page-loader/page-loader.component';
import { ListingPageComponent } from '../listing/listing-page.component';

@Component({
  selector: 'app-comercial',
  standalone: true,
  imports: [ListingPageComponent, PageLoaderComponent],
  templateUrl: './comercial.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ComercialComponent implements OnInit {
  readonly loading = signal(true);

  ngOnInit(): void {
    window.setTimeout(() => this.loading.set(false), 1500);
  }
}
