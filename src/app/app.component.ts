import { ChangeDetectionStrategy, Component } from '@angular/core';

import { CtaBannerComponent } from './features/cta-banner/cta-banner.component';
import { FooterComponent } from './features/footer/footer.component';
import { HeaderComponent } from './features/header/header.component';
import { HeroComponent } from './features/hero/hero.component';
import { PropertyGridComponent } from './features/property-grid/property-grid.component';
import { StatsBarComponent } from './features/stats-bar/stats-bar.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    HeaderComponent,
    HeroComponent,
    StatsBarComponent,
    PropertyGridComponent,
    CtaBannerComponent,
    FooterComponent,
  ],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AppComponent {}
