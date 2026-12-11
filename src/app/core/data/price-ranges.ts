import { OperationTab, PriceRange } from '../models/search-criteria.model';

/**
 * Catálogo único de rangos de precio por operación.
 * Vive aquí (y no dentro del buscador) para que el listado pueda resolver un
 * rango por id cuando llega por query params.
 */
export const PRICE_RANGES: Record<OperationTab, readonly PriceRange[]> = {
  Compra: [
    { id: 'compra-hasta-300', label: 'Hasta $300.000.000', min: 0, max: 300_000_000 },
    {
      id: 'compra-300-600',
      label: '$300 a $600 millones',
      min: 300_000_000,
      max: 600_000_000,
    },
    {
      id: 'compra-600-1000',
      label: '$600 a $1.000 millones',
      min: 600_000_000,
      max: 1_000_000_000,
    },
    {
      id: 'compra-mas-1000',
      label: 'Más de $1.000 millones',
      min: 1_000_000_000,
      max: Number.MAX_SAFE_INTEGER,
    },
  ],
  Arriendo: [
    { id: 'arriendo-hasta-2', label: 'Hasta $2.000.000', min: 0, max: 2_000_000 },
    { id: 'arriendo-2-3', label: '$2 a $3 millones', min: 2_000_000, max: 3_000_000 },
    { id: 'arriendo-3-5', label: '$3 a $5 millones', min: 3_000_000, max: 5_000_000 },
    {
      id: 'arriendo-mas-5',
      label: 'Más de $5 millones',
      min: 5_000_000,
      max: Number.MAX_SAFE_INTEGER,
    },
  ],
  Comercial: [
    { id: 'comercial-hasta-300', label: 'Hasta $300.000.000', min: 0, max: 300_000_000 },
    {
      id: 'comercial-300-600',
      label: '$300 a $600 millones',
      min: 300_000_000,
      max: 600_000_000,
    },
    {
      id: 'comercial-mas-600',
      label: 'Más de $600 millones',
      min: 600_000_000,
      max: Number.MAX_SAFE_INTEGER,
    },
  ],
};

/** Devuelve el rango con ese id dentro de la pestaña, o null. */
export function findPriceRange(tab: OperationTab, id: string): PriceRange | null {
  if (!id) {
    return null;
  }

  return PRICE_RANGES[tab].find((range) => range.id === id) ?? null;
}
