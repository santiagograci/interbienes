import { ChangeDetectionStrategy, Component, Input, OnInit, computed, output, signal } from '@angular/core';

import { PRICE_RANGES } from '../../core/data/price-ranges';
import { PropertyType } from '../../core/models/property.model';
import { OperationTab, PriceRange, SearchCriteria } from '../../core/models/search-criteria.model';
import { CustomSelectComponent } from '../../shared/custom-select/custom-select.component';

/** Primera opción de Municipio/Barrio: representa "sin filtro". */
const ALL_ZONES = 'Todas las zonas';

/** Primera opción de Tipo de inmueble: representa "sin filtro". */
const ALL_TYPES = 'Todos los tipos';

@Component({
  selector: 'app-search-bar',
  standalone: true,
  imports: [CustomSelectComponent],
  templateUrl: './search-bar.component.html',
  styleUrl: './search-bar.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SearchBarComponent implements OnInit {
  /** Pestaña con la que arranca el buscador. */
  @Input() initialTab: OperationTab = 'Compra';

  /** Valores iniciales cuando el listado llega con filtros por query params. */
  @Input() initialLocation = '';
  @Input() initialType: PropertyType | '' = '';
  @Input() initialCode = '';
  @Input() initialPriceId = '';

  /** Oculta las pestañas cuando la vista ya decidió la operación. */
  @Input() showTabs = true;

  /** Muestra el resumen de la última búsqueda bajo el formulario. */
  @Input() showStatus = true;

  readonly search = output<SearchCriteria>();

  readonly tabs: readonly OperationTab[] = ['Compra', 'Arriendo', 'Comercial'];

  readonly locationOptions: readonly string[] = [
    ALL_ZONES,
    'Envigado',
    'El Poblado',
    'Laureles',
    'Sabaneta',
    'Itagüí',
    'Bello',
    'Medellín',
  ];

  readonly typeOptions: readonly string[] = [
    ALL_TYPES,
    'Apartamento',
    'Casa',
    'Apartaestudio',
    'Oficina',
    'Local',
  ];

  readonly activeTab = signal<OperationTab>('Compra');
  readonly location = signal('');
  readonly type = signal<PropertyType | ''>('');
  readonly code = signal('');
  readonly priceId = signal('');
  readonly lastSearch = signal<string | null>(null);

  readonly priceOptions = computed<readonly PriceRange[]>(() => PRICE_RANGES[this.activeTab()]);

  readonly selectedPrice = computed<PriceRange | null>(() => {
    const id = this.priceId();

    return id ? (this.priceOptions().find((option) => option.id === id) ?? null) : null;
  });

  ngOnInit(): void {
    this.activeTab.set(this.initialTab);
    this.location.set(this.initialLocation);
    this.type.set(this.initialType);
    this.code.set(this.initialCode);
    this.priceId.set(this.initialPriceId);
  }

  selectTab(tab: OperationTab): void {
    if (this.activeTab() === tab) {
      return;
    }

    this.activeTab.set(tab);
    this.priceId.set('');
    this.lastSearch.set(null);
  }

  onLocationSelect(value: string): void {
    this.location.set(value);
  }

  onTypeSelect(value: string): void {
    this.type.set(value as PropertyType | '');
  }

  onPriceChange(event: Event): void {
    this.priceId.set((event.target as HTMLSelectElement).value);
  }

  onCodeChange(event: Event): void {
    this.code.set((event.target as HTMLInputElement).value);
  }

  onSubmit(event: Event): void {
    event.preventDefault();

    const tab = this.activeTab();
    const operation = tab === 'Compra' ? 'Venta' : tab;
    const price = this.selectedPrice();
    const code = this.code().trim();

    this.lastSearch.set(
      [
        tab,
        this.location() || 'todas las zonas',
        this.type() || 'todos los tipos',
        price ? price.label : 'cualquier precio',
        code ? `código ${code}` : null,
      ]
        .filter((part): part is string => part !== null)
        .join(' · '),
    );

    this.search.emit({
      operation,
      location: this.location(),
      type: this.type(),
      code,
      price,
    });
  }
}
