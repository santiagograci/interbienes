import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';

import { PropertyService } from '../../core/services/property.service';
import { CtaBannerComponent } from '../cta-banner/cta-banner.component';
import { HeroComponent } from '../hero/hero.component';
import { PropertyGridComponent } from '../property-grid/property-grid.component';
import { StatsBarComponent } from '../stats-bar/stats-bar.component';
import { PageLoaderComponent } from '../../shared/page-loader/page-loader.component';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [
    RouterLink,
    HeroComponent,
    StatsBarComponent,
    PropertyGridComponent,
    CtaBannerComponent,
    PageLoaderComponent,
  ],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HomeComponent {
  private readonly properties = inject(PropertyService);

  /** Destacados marcados en el panel de administración. */
  readonly featured = this.properties.featured;

  readonly loading = signal(true);

  constructor() {
    window.setTimeout(() => this.loading.set(false), 1500);
  }
}
