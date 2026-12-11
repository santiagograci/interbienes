import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  selector: 'app-cta-banner',
  standalone: true,
  imports: [],
  templateUrl: './cta-banner.component.html',
  styleUrl: './cta-banner.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CtaBannerComponent {
  readonly perks: readonly string[] = [
    'Fotografía, video y recorrido 360° incluidos',
    'Publicación en los principales portales del país',
    'Estudio de títulos, avalúo y revisión legal',
  ];
}
