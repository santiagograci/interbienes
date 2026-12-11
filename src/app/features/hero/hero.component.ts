import { ChangeDetectionStrategy, Component } from '@angular/core';

import { SearchBarComponent } from '../search-bar/search-bar.component';

@Component({
  selector: 'app-hero',
  standalone: true,
  imports: [SearchBarComponent],
  templateUrl: './hero.component.html',
  styleUrl: './hero.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HeroComponent {
  readonly highlights: readonly string[] = [
    'Sin costo de publicación',
    'Asesoría personalizada',
    'Fotos profesionales incluidas',
  ];
}
