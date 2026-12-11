import { ChangeDetectionStrategy, Component, computed, output, signal } from '@angular/core';

import { PropertyType } from '../../core/models/property.model';
import { SearchCriteria } from '../../core/models/search-criteria.model';

export type OperationTab = 'Compra' | 'Arriendo' | 'Comercial';

@Component({
  selector: 'app-search-bar',
  standalone: true,
  imports: [],
  templateUrl: './search-bar.component.html',
  styleUrl: './search-bar.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SearchBarComponent {
  readonly search = output<SearchCriteria>();

  readonly tabs: readonly OperationTab[] = ['Compra', 'Arriendo', 'Comercial'];

  readonly locations: readonly string[] = [
    'Bogotá',
    'Medellín',
    'Cali',
    'Cartagena',
    'Barranquilla',
    'Chía',
    'Envigado',
  ];

  readonly propertyTypes: readonly PropertyType[] = [
    'Apartamento',
    'Casa',
    'Apartaestudio',
    'Oficina',
    'Local',
  ];

  private readonly priceOptionsByTab: Record<OperationTab, readonly string[]> = {
    Compra: [
      'Hasta $300.000.000',
      '$300 a $600 millones',
      '$600 a $1.000 millones',
      'Más de $1.000 millones',
    ],
    Arriendo: ['Hasta $2.000.000', '$2 a $4 millones', '$4 a $7 millones', 'Más de $7 millones'],
    Comercial: ['Hasta $5.000.000', '$5 a $10 millones', 'Más de $10 millones'],
  };

  readonly activeTab = signal<OperationTab>('Compra');
  readonly location = signal('');
  readonly type = signal<PropertyType | ''>('');
  readonly price = signal('');
  readonly lastSearch = signal<string | null>(null);

  readonly priceOptions = computed<readonly string[]>(() => this.priceOptionsByTab[this.activeTab()]);

  selectTab(tab: OperationTab): void {
    if (this.activeTab() === tab) {
      return;
    }

    this.activeTab.set(tab);
    this.price.set('');
    this.lastSearch.set(null);
  }

  onLocationChange(event: Event): void {
    this.location.set(this.readSelectValue(event));
  }

  onTypeChange(event: Event): void {
    this.type.set(this.readSelectValue(event) as PropertyType | '');
  }

  onPriceChange(event: Event): void {
    this.price.set(this.readSelectValue(event));
  }

  onSubmit(event: Event): void {
    event.preventDefault();

    const tab = this.activeTab();
    const operation = tab === 'Compra' ? 'Venta' : tab;

    this.lastSearch.set(
      [
        tab,
        this.location() || 'todas las ciudades',
        this.type() || 'todos los tipos',
        this.price() || 'cualquier precio',
      ].join(' · '),
    );

    this.search.emit({
      operation,
      location: this.location(),
      type: this.type(),
      price: this.price(),
    });
  }

  private readSelectValue(event: Event): string {
    return (event.target as HTMLSelectElement).value;
  }
}
