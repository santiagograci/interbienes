import {
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  Input,
  OnDestroy,
  OnInit,
  computed,
  inject,
  signal,
  viewChild,
} from '@angular/core';
import { ActivatedRoute } from '@angular/router';

import { findPriceRange } from '../../core/data/price-ranges';
import { Operation, Property, PropertyType } from '../../core/models/property.model';
import { OperationTab, SearchCriteria } from '../../core/models/search-criteria.model';
import { PropertyService } from '../../core/services/property.service';
import { PageHeaderComponent } from '../../shared/page-header/page-header.component';
import { PropertyCardComponent } from '../property-card/property-card.component';
import { SearchBarComponent } from '../search-bar/search-bar.component';

/** Inmuebles por página en los listados. */
const PAGE_SIZE = 12;

/** Duración del skeleton al cambiar de página (ms). */
const LOADING_MS = 500;

/**
 * Listado reutilizable: cabecera, buscador, grid paginado con skeleton y paginador.
 * Acepta filtros por query params (`municipio`, `tipo`, `codigo`, `precio`).
 */
@Component({
  selector: 'app-listing-page',
  standalone: true,
  imports: [PageHeaderComponent, SearchBarComponent, PropertyCardComponent],
  templateUrl: './listing-page.component.html',
  styleUrl: './listing-page.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ListingPageComponent implements OnInit, OnDestroy {
  private readonly route = inject(ActivatedRoute);
  private readonly properties = inject(PropertyService);
  private readonly resultsRef = viewChild<ElementRef<HTMLElement>>('results');

  @Input({ required: true }) operation!: Operation;
  @Input({ required: true }) title!: string;
  @Input() eyebrow = '';
  @Input() lead = '';

  readonly pageSize = PAGE_SIZE;

  /** Inventario de la operación, siempre sincronizado con el servicio. */
  readonly inventory = computed<readonly Property[]>(() =>
    this.properties.byOperation(this.operation),
  );

  /** Filtros vigentes; `null` significa "sin filtrar". */
  readonly criteria = signal<SearchCriteria | null>(null);

  /** Página actual, empieza en 1. */
  readonly page = signal(1);

  /** Mientras es true se pintan las tarjetas skeleton. */
  readonly loading = signal(false);

  /** Un skeleton por tarjeta real de la página que se está cargando. */
  readonly skeletonItems = computed<readonly number[]>(() => {
    const remaining = this.total() - (this.page() - 1) * this.pageSize;
    const count = Math.max(1, Math.min(this.pageSize, remaining));

    return Array.from({ length: count }, (_, index) => index);
  });

  private loadingTimer: number | undefined;

  /* Valores iniciales para el buscador (leídos de la URL) */
  initialLocation = '';
  initialType: PropertyType | '' = '';
  initialCode = '';
  initialPriceId = '';

  readonly results = computed<readonly Property[]>(() => {
    const filters = this.criteria();
    const base = this.inventory();

    if (!filters) {
      return base;
    }

    const code = filters.code.trim().toLowerCase();

    return base.filter((property) => {
      const matchesZone =
        !filters.location ||
        property.city === filters.location ||
        property.neighborhood === filters.location;
      const matchesType = !filters.type || property.type === filters.type;
      const matchesCode = !code || property.code.toLowerCase().includes(code);
      const matchesPrice =
        !filters.price ||
        (property.price >= filters.price.min && property.price <= filters.price.max);

      return matchesZone && matchesType && matchesCode && matchesPrice;
    });
  });

  readonly total = computed(() => this.results().length);

  readonly totalPages = computed(() => Math.max(1, Math.ceil(this.total() / this.pageSize)));

  readonly pagedResults = computed<readonly Property[]>(() => {
    const start = (this.page() - 1) * this.pageSize;

    return this.results().slice(start, start + this.pageSize);
  });

  readonly rangeStart = computed(() =>
    this.total() === 0 ? 0 : (this.page() - 1) * this.pageSize + 1,
  );

  readonly rangeEnd = computed(() => Math.min(this.page() * this.pageSize, this.total()));

  readonly pages = computed<readonly number[]>(() =>
    Array.from({ length: this.totalPages() }, (_, index) => index + 1),
  );

  readonly hasPrevious = computed(() => this.page() > 1);

  readonly hasNext = computed(() => this.page() < this.totalPages());

  /** Pestaña del buscador según la operación del listado. */
  get tab(): OperationTab {
    if (this.operation === 'Arriendo') {
      return 'Arriendo';
    }

    if (this.operation === 'Comercial') {
      return 'Comercial';
    }

    return 'Compra';
  }

  get hasFilters(): boolean {
    return this.criteria() !== null;
  }

  ngOnInit(): void {
    const params = this.route.snapshot.queryParamMap;
    this.initialLocation = params.get('municipio') ?? '';
    this.initialType = (params.get('tipo') ?? '') as PropertyType | '';
    this.initialCode = params.get('codigo') ?? '';
    this.initialPriceId = params.get('precio') ?? '';

    if (this.initialLocation || this.initialType || this.initialCode || this.initialPriceId) {
      this.criteria.set({
        operation: this.operation,
        location: this.initialLocation,
        type: this.initialType,
        code: this.initialCode,
        price: findPriceRange(this.tab, this.initialPriceId),
      });
    }
  }

  ngOnDestroy(): void {
    this.clearLoadingTimer();
  }

  onSearch(criteria: SearchCriteria): void {
    this.criteria.set(criteria);
    this.page.set(1);
    this.startLoading();
  }

  clearFilters(): void {
    this.criteria.set(null);
    this.page.set(1);
    this.initialLocation = '';
    this.initialType = '';
    this.initialCode = '';
    this.initialPriceId = '';
    this.startLoading();
  }

  goTo(page: number): void {
    const target = Math.min(Math.max(1, page), this.totalPages());

    if (target === this.page()) {
      return;
    }

    this.page.set(target);
    this.startLoading();
    this.resultsRef()?.nativeElement.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  /** Simula la carga de la nueva página mostrando skeletons 500 ms. */
  private startLoading(): void {
    this.clearLoadingTimer();
    this.loading.set(true);

    this.loadingTimer = window.setTimeout(() => {
      this.loading.set(false);
      this.loadingTimer = undefined;
    }, LOADING_MS);
  }

  private clearLoadingTimer(): void {
    if (this.loadingTimer !== undefined) {
      window.clearTimeout(this.loadingTimer);
      this.loadingTimer = undefined;
    }
  }
}
