import { Operation, PropertyType } from './property.model';

/** Pestañas del buscador. */
export type OperationTab = 'Compra' | 'Arriendo' | 'Comercial';

/** Rango de precio seleccionado en el buscador. Valores en pesos colombianos. */
export interface PriceRange {
  readonly id: string;
  readonly label: string;
  readonly min: number;
  readonly max: number;
}

/** Criterios que el buscador emite al enviar el formulario. */
export interface SearchCriteria {
  readonly operation: Operation;
  /** Municipio o barrio elegido (Envigado, El Poblado, Laureles...). */
  readonly location: string;
  readonly type: PropertyType | '';
  /** Código del inmueble (INT-001 o un fragmento). */
  readonly code: string;
  readonly price: PriceRange | null;
}
