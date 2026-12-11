import { ChangeDetectionStrategy, Component } from '@angular/core';

type StatIcon = 'building' | 'pin' | 'award' | 'heart';

interface Stat {
  readonly icon: StatIcon;
  readonly value: string;
  readonly label: string;
}

@Component({
  selector: 'app-stats-bar',
  standalone: true,
  imports: [],
  templateUrl: './stats-bar.component.html',
  styleUrl: './stats-bar.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class StatsBarComponent {
  readonly stats: readonly Stat[] = [
    { icon: 'building', value: '+12.000', label: 'Inmuebles en portafolio' },
    { icon: 'pin', value: '18', label: 'Ciudades con cobertura' },
    { icon: 'award', value: '20 años', label: 'De experiencia en el sector' },
    { icon: 'heart', value: '98%', label: 'Clientes satisfechos' },
  ];
}
