import { ChangeDetectionStrategy, Component, OnInit, signal } from '@angular/core';

import { PageHeaderComponent } from '../../shared/page-header/page-header.component';
import { PageLoaderComponent } from '../../shared/page-loader/page-loader.component';
import { StatsBarComponent } from '../stats-bar/stats-bar.component';

interface Hito {
  readonly year: string;
  readonly title: string;
  readonly text: string;
}

interface Valor {
  readonly title: string;
  readonly text: string;
}

@Component({
  selector: 'app-nosotros',
  standalone: true,
  imports: [PageHeaderComponent, StatsBarComponent, PageLoaderComponent],
  templateUrl: './nosotros.component.html',
  styleUrl: './nosotros.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class NosotrosComponent implements OnInit {
  readonly loading = signal(true);

  ngOnInit(): void {
    window.setTimeout(() => this.loading.set(false), 1500);
  }

  readonly hitos: readonly Hito[] = [
    {
      year: '2004',
      title: 'Nace Interbienes en Envigado',
      text: 'Abrimos oficina en el centro de Envigado con tres asesores y un portafolio de 40 inmuebles en el Valle de Aburrá.',
    },
    {
      year: '2011',
      title: 'Sede propia en La Casona',
      text: 'Nos trasladamos al Centro Ejecutivo La Casona, sobre la carrera 43 A, donde hoy atendemos a compradores, arrendatarios y propietarios.',
    },
    {
      year: '2018',
      title: 'Área legal y estudio de títulos',
      text: 'Sumamos un equipo jurídico interno que revisa cada promesa, escritura y contrato de arrendamiento antes de la firma.',
    },
    {
      year: '2024',
      title: 'Más de 12.000 inmuebles gestionados',
      text: 'Hoy cubrimos Envigado, Sabaneta, Itagüí, Bello y Medellín con procesos digitales de principio a fin.',
    },
  ];

  readonly valores: readonly Valor[] = [
    {
      title: 'Transparencia',
      text: 'El precio es el precio: avalúo previo, fotos reales y un historial completo del inmueble antes de publicarlo.',
    },
    {
      title: 'Acompañamiento',
      text: 'Un solo asesor te acompaña desde la primera visita hasta la entrega de llaves. Sin call centers.',
    },
    {
      title: 'Rigor documental',
      text: 'Revisamos linderos, títulos y paz y salvo en cada operación. Si algo no está en orden, no cerramos negocio.',
    },
  ];
}
