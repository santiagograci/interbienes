export type Operation = 'Venta' | 'Arriendo' | 'Comercial';

export type PropertyType = 'Apartamento' | 'Casa' | 'Apartaestudio' | 'Oficina' | 'Local';

/** Municipios y zonas donde hay inventario. */
export type City = 'Envigado' | 'Sabaneta' | 'Itagüí' | 'Bello' | 'Medellín' | 'Llanogrande';

/** Inmueble del inventario, editable desde el panel de administración. */
export interface Property {
  readonly id: number;
  /** Código comercial que se muestra en la tarjeta (INT-001 … INT-050). */
  readonly code: string;
  readonly title: string;
  readonly operation: Operation;
  readonly type: PropertyType;
  readonly city: City;
  readonly neighborhood: string;
  /** Valor en COP. En "Arriendo" el precio es mensual. */
  readonly price: number;
  readonly bedrooms: number;
  readonly bathrooms: number;
  readonly parking: number;
  /** Área construida en metros cuadrados. */
  readonly area: number;
  readonly image: string;
  readonly imageAlt: string;
  readonly description?: string;
  /** Si es false, el inmueble no aparece en el sitio público. */
  readonly published: boolean;
  readonly isNew?: boolean;
  /** Solo los destacados se muestran en la portada. */
  readonly isFeatured?: boolean;
}
