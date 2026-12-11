export type Operation = 'Venta' | 'Arriendo';

export type PropertyType = 'Apartamento' | 'Casa' | 'Apartaestudio' | 'Oficina' | 'Local';

export type City = 'Bogotá' | 'Medellín';

/** Inmueble del inventario de la demo. */
export interface Property {
  readonly id: number;
  readonly title: string;
  readonly operation: Operation;
  readonly type: PropertyType;
  readonly city: City;
  readonly neighborhood: string;
  /** Valor mensual en COP cuando la operación es "Arriendo". */
  readonly price: number;
  readonly bedrooms: number;
  readonly bathrooms: number;
  readonly parking: number;
  /** Área construida en metros cuadrados. */
  readonly area: number;
  readonly image: string;
  readonly imageAlt: string;
  readonly isNew?: boolean;
}
