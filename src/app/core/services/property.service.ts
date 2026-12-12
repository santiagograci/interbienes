import { Injectable, computed, signal } from '@angular/core';

import { MOCK_PROPERTIES } from '../data/mock-properties';
import { City, Operation, Property, PropertyType } from '../models/property.model';

const STORAGE_KEY = 'interbienes-properties-v1';

/** Datos que edita el formulario del administrador. */
export interface PropertyDraft {
  readonly code: string;
  readonly title: string;
  readonly operation: Operation;
  readonly type: PropertyType;
  readonly city: City;
  readonly neighborhood: string;
  readonly price: number;
  readonly bedrooms: number;
  readonly bathrooms: number;
  readonly parking: number;
  readonly area: number;
  readonly image: string;
  readonly description: string;
  readonly published: boolean;
  readonly isFeatured: boolean;
}

/**
 * Fuente única de verdad del inventario.
 * Mantiene el estado en signals, persiste en localStorage y expone
 * vistas derivadas para el sitio público y para el panel de administración.
 */
@Injectable({ providedIn: 'root' })
export class PropertyService {
  private readonly items = signal<readonly Property[]>(this.load());

  /** Todos los inmuebles, incluidos los borradores (uso del admin). */
  readonly all = this.items.asReadonly();

  /** Solo los publicados (uso del sitio público). */
  readonly published = computed(() => this.items().filter((property) => property.published));

  /** Destacados de la portada. */
  readonly featured = computed(() => this.published().filter((property) => property.isFeatured).slice(0, 6));

  /** Totales rápidos para el dashboard. */
  readonly stats = computed(() => {
    const all = this.items();
    const published = all.filter((property) => property.published).length;

    return {
      total: all.length,
      published,
      drafts: all.length - published,
      featured: all.filter((property) => property.isFeatured).length,
    };
  });

  byId(id: number): Property | undefined {
    return this.items().find((property) => property.id === id);
  }

  byOperation(operation: Operation): readonly Property[] {
    return this.published().filter((property) => property.operation === operation);
  }

  create(draft: PropertyDraft): Property {
    const nextId = this.items().reduce((max, item) => Math.max(max, item.id), 0) + 1;
    const property: Property = {
      ...draft,
      id: nextId,
      imageAlt: `${draft.type} en ${draft.neighborhood}, ${draft.city}`,
    };

    this.commit([...this.items(), property]);

    return property;
  }

  update(id: number, draft: PropertyDraft): void {
    this.commit(
      this.items().map((property) =>
        property.id === id
          ? {
              ...property,
              ...draft,
              id,
              imageAlt: `${draft.type} en ${draft.neighborhood}, ${draft.city}`,
            }
          : property,
      ),
    );
  }

  remove(id: number): void {
    this.commit(this.items().filter((property) => property.id !== id));
  }

  /** Vuelve a los 50 inmuebles originales del mock. */
  reset(): void {
    this.commit(MOCK_PROPERTIES);
  }

  private commit(next: readonly Property[]): void {
    this.items.set(next);
    this.persist(next);
  }

  private load(): readonly Property[] {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);

      if (raw) {
        const parsed: unknown = JSON.parse(raw);

        if (Array.isArray(parsed) && parsed.length > 0) {
          return parsed as readonly Property[];
        }
      }
    } catch {
      // Datos corruptos o almacenamiento no disponible: se usa el mock.
    }

    return MOCK_PROPERTIES;
  }

  private persist(items: readonly Property[]): void {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {
      // Sin almacenamiento el estado sigue vivo en memoria.
    }
  }
}
