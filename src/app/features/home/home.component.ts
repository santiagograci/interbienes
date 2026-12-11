import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';

import { MOCK_PROPERTIES } from '../../core/data/mock-properties';
import { Property } from '../../core/models/property.model';
import { CtaBannerComponent } from '../cta-banner/cta-banner.component';
import { HeroComponent } from '../hero/hero.component';
import { PropertyGridComponent } from '../property-grid/property-grid.component';
import { StatsBarComponent } from '../stats-bar/stats-bar.component';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [RouterLink, HeroComponent, StatsBarComponent, PropertyGridComponent, CtaBannerComponent],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HomeComponent {
  /** Solo los inmuebles marcados como destacados en el mock (6). */
  readonly featured: readonly Property[] = MOCK_PROPERTIES.filter(
    (property) => property.isFeatured === true,
  );
}
