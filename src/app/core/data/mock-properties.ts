import { City, Operation, Property, PropertyType } from '../models/property.model';

/**
 * Catálogo de 50 inmuebles generado a partir de una tabla de datos.
 * Precios en pesos colombianos (COP); en "Arriendo" son mensuales.
 *
 * Imágenes: Picsum con semilla determinista por inmueble
 * (`picsum.photos/seed/intN/800/600`), de modo que cada propiedad conserva
 * siempre la misma foto y la galería del detalle tiene variantes estables.
 */

/** Foto principal (variante 1) o una variante de galería (2, 3, 4). */
function imageSeed(id: number, variant = 1): string {
  return variant === 1
    ? `https://picsum.photos/seed/int${id}/800/600`
    : `https://picsum.photos/seed/int${id}-${variant}/800/600`;
}

/** Galería de 4 fotos estables para la vista de detalle. */
export function galleryFor(id: number): readonly string[] {
  return [1, 2, 3, 4].map((variant) => imageSeed(id, variant));
}

const TITLE_PREFIX: Record<PropertyType, readonly string[]> = {
  Casa: [
    'Casa con jardín',
    'Casa esquinera',
    'Casa campestre',
    'Casa familiar',
    'Casa con piscina',
    'Casa de dos pisos',
  ],
  Apartamento: [
    'Apartamento con balcón',
    'Apartamento amoblado',
    'Apartamento luminoso',
    'Apartamento con vista',
    'Apartamento familiar',
    'Apartamento moderno',
  ],
  Apartaestudio: [
    'Apartaestudio amoblado',
    'Apartaestudio con cocina integral',
    'Apartaestudio independiente',
  ],
  Oficina: ['Oficina moderna', 'Oficina con sala de juntas', 'Oficina en torre empresarial'],
  Local: ['Local comercial', 'Local esquinero', 'Local con vitrina'],
};

interface Seed {
  readonly operation: Operation;
  readonly type: PropertyType;
  readonly city: City;
  readonly neighborhood: string;
  readonly price: number;
  readonly bedrooms: number;
  readonly bathrooms: number;
  readonly parking: number;
  readonly area: number;
  readonly featured?: boolean;
}

const SEEDS: readonly Seed[] = [
  // ----------------------------- Venta · 20 -------------------------------
  { operation: 'Venta', type: 'Casa', city: 'Envigado', neighborhood: 'El Dorado', price: 450_000_000, bedrooms: 3, bathrooms: 2, parking: 2, area: 118, featured: true },
  { operation: 'Venta', type: 'Apartamento', city: 'Medellín', neighborhood: 'El Poblado', price: 850_000_000, bedrooms: 2, bathrooms: 2, parking: 1, area: 96, featured: true },
  { operation: 'Venta', type: 'Casa', city: 'Sabaneta', neighborhood: 'La Doctora', price: 690_000_000, bedrooms: 4, bathrooms: 3, parking: 2, area: 180, featured: true },
  { operation: 'Venta', type: 'Apartamento', city: 'Medellín', neighborhood: 'Laureles', price: 520_000_000, bedrooms: 2, bathrooms: 2, parking: 1, area: 84 },
  { operation: 'Venta', type: 'Casa', city: 'Envigado', neighborhood: 'La Paz', price: 780_000_000, bedrooms: 3, bathrooms: 3, parking: 2, area: 165 },
  { operation: 'Venta', type: 'Apartamento', city: 'Medellín', neighborhood: 'El Poblado', price: 1_150_000_000, bedrooms: 3, bathrooms: 3, parking: 2, area: 132 },
  { operation: 'Venta', type: 'Apartaestudio', city: 'Medellín', neighborhood: 'Laureles', price: 320_000_000, bedrooms: 1, bathrooms: 1, parking: 1, area: 48 },
  { operation: 'Venta', type: 'Casa', city: 'Llanogrande', neighborhood: 'La Convención', price: 1_500_000_000, bedrooms: 4, bathrooms: 4, parking: 3, area: 320 },
  { operation: 'Venta', type: 'Apartamento', city: 'Sabaneta', neighborhood: 'Aves María', price: 430_000_000, bedrooms: 2, bathrooms: 2, parking: 1, area: 78 },
  { operation: 'Venta', type: 'Casa', city: 'Itagüí', neighborhood: 'Santa María', price: 395_000_000, bedrooms: 3, bathrooms: 2, parking: 2, area: 124 },
  { operation: 'Venta', type: 'Apartamento', city: 'Medellín', neighborhood: 'El Poblado', price: 960_000_000, bedrooms: 2, bathrooms: 2, parking: 2, area: 104 },
  { operation: 'Venta', type: 'Casa', city: 'Bello', neighborhood: 'Niquía', price: 365_000_000, bedrooms: 3, bathrooms: 2, parking: 1, area: 110 },
  { operation: 'Venta', type: 'Apartamento', city: 'Envigado', neighborhood: 'Centro', price: 480_000_000, bedrooms: 2, bathrooms: 2, parking: 1, area: 88 },
  { operation: 'Venta', type: 'Apartamento', city: 'Medellín', neighborhood: 'Laureles', price: 640_000_000, bedrooms: 3, bathrooms: 2, parking: 2, area: 112 },
  { operation: 'Venta', type: 'Casa', city: 'Sabaneta', neighborhood: 'La Florida', price: 560_000_000, bedrooms: 3, bathrooms: 2, parking: 2, area: 140 },
  { operation: 'Venta', type: 'Apartaestudio', city: 'Medellín', neighborhood: 'El Poblado', price: 390_000_000, bedrooms: 1, bathrooms: 1, parking: 1, area: 52 },
  { operation: 'Venta', type: 'Casa', city: 'Llanogrande', neighborhood: 'El Carmen', price: 1_280_000_000, bedrooms: 4, bathrooms: 3, parking: 3, area: 280 },
  { operation: 'Venta', type: 'Apartamento', city: 'Itagüí', neighborhood: 'Prado', price: 340_000_000, bedrooms: 2, bathrooms: 2, parking: 1, area: 76 },
  { operation: 'Venta', type: 'Casa', city: 'Envigado', neighborhood: 'Las Antillas', price: 610_000_000, bedrooms: 3, bathrooms: 2, parking: 2, area: 150 },
  { operation: 'Venta', type: 'Apartamento', city: 'Bello', neighborhood: 'Centro', price: 295_000_000, bedrooms: 2, bathrooms: 1, parking: 1, area: 68 },

  // ---------------------------- Arriendo · 25 -----------------------------
  { operation: 'Arriendo', type: 'Apartamento', city: 'Medellín', neighborhood: 'Laureles', price: 2_500_000, bedrooms: 2, bathrooms: 2, parking: 1, area: 78, featured: true },
  { operation: 'Arriendo', type: 'Casa', city: 'Envigado', neighborhood: 'La Paz', price: 3_200_000, bedrooms: 3, bathrooms: 2, parking: 2, area: 150, featured: true },
  { operation: 'Arriendo', type: 'Apartaestudio', city: 'Medellín', neighborhood: 'El Poblado', price: 1_800_000, bedrooms: 1, bathrooms: 1, parking: 1, area: 46, featured: true },
  { operation: 'Arriendo', type: 'Casa', city: 'Sabaneta', neighborhood: 'Aves María', price: 2_800_000, bedrooms: 3, bathrooms: 2, parking: 1, area: 130 },
  { operation: 'Arriendo', type: 'Apartamento', city: 'Medellín', neighborhood: 'El Poblado', price: 4_200_000, bedrooms: 3, bathrooms: 2, parking: 2, area: 118 },
  { operation: 'Arriendo', type: 'Apartaestudio', city: 'Medellín', neighborhood: 'Laureles', price: 1_450_000, bedrooms: 1, bathrooms: 1, parking: 1, area: 42 },
  { operation: 'Arriendo', type: 'Casa', city: 'Llanogrande', neighborhood: 'La Convención', price: 6_500_000, bedrooms: 4, bathrooms: 4, parking: 3, area: 300 },
  { operation: 'Arriendo', type: 'Apartamento', city: 'Envigado', neighborhood: 'Centro', price: 2_100_000, bedrooms: 2, bathrooms: 2, parking: 1, area: 82 },
  { operation: 'Arriendo', type: 'Casa', city: 'Itagüí', neighborhood: 'Santa María', price: 2_400_000, bedrooms: 3, bathrooms: 2, parking: 2, area: 126 },
  { operation: 'Arriendo', type: 'Apartamento', city: 'Bello', neighborhood: 'Niquía', price: 1_650_000, bedrooms: 2, bathrooms: 2, parking: 1, area: 74 },
  { operation: 'Arriendo', type: 'Apartaestudio', city: 'Envigado', neighborhood: 'El Dorado', price: 1_350_000, bedrooms: 1, bathrooms: 1, parking: 1, area: 40 },
  { operation: 'Arriendo', type: 'Casa', city: 'Envigado', neighborhood: 'Las Antillas', price: 3_800_000, bedrooms: 4, bathrooms: 3, parking: 2, area: 190 },
  { operation: 'Arriendo', type: 'Apartamento', city: 'Medellín', neighborhood: 'Laureles', price: 2_950_000, bedrooms: 2, bathrooms: 2, parking: 2, area: 96 },
  { operation: 'Arriendo', type: 'Casa', city: 'Sabaneta', neighborhood: 'La Doctora', price: 3_400_000, bedrooms: 3, bathrooms: 3, parking: 2, area: 170 },
  { operation: 'Arriendo', type: 'Apartamento', city: 'Medellín', neighborhood: 'El Poblado', price: 3_600_000, bedrooms: 2, bathrooms: 2, parking: 1, area: 90 },
  { operation: 'Arriendo', type: 'Apartaestudio', city: 'Medellín', neighborhood: 'El Poblado', price: 1_950_000, bedrooms: 1, bathrooms: 1, parking: 1, area: 48 },
  { operation: 'Arriendo', type: 'Casa', city: 'Llanogrande', neighborhood: 'El Carmen', price: 5_200_000, bedrooms: 4, bathrooms: 3, parking: 2, area: 250 },
  { operation: 'Arriendo', type: 'Apartamento', city: 'Itagüí', neighborhood: 'Prado', price: 1_550_000, bedrooms: 2, bathrooms: 1, parking: 1, area: 66 },
  { operation: 'Arriendo', type: 'Casa', city: 'Bello', neighborhood: 'Centro', price: 2_200_000, bedrooms: 3, bathrooms: 2, parking: 1, area: 118 },
  { operation: 'Arriendo', type: 'Apartamento', city: 'Envigado', neighborhood: 'La Paz', price: 2_750_000, bedrooms: 3, bathrooms: 2, parking: 2, area: 104 },
  { operation: 'Arriendo', type: 'Apartaestudio', city: 'Sabaneta', neighborhood: 'Aves María', price: 1_600_000, bedrooms: 1, bathrooms: 1, parking: 1, area: 44 },
  { operation: 'Arriendo', type: 'Apartamento', city: 'Medellín', neighborhood: 'Laureles', price: 2_300_000, bedrooms: 2, bathrooms: 2, parking: 1, area: 80 },
  { operation: 'Arriendo', type: 'Casa', city: 'Envigado', neighborhood: 'Centro', price: 2_900_000, bedrooms: 3, bathrooms: 2, parking: 2, area: 145 },
  { operation: 'Arriendo', type: 'Apartamento', city: 'Medellín', neighborhood: 'El Poblado', price: 5_400_000, bedrooms: 3, bathrooms: 3, parking: 2, area: 140 },
  { operation: 'Arriendo', type: 'Casa', city: 'Itagüí', neighborhood: 'Santa María', price: 2_600_000, bedrooms: 3, bathrooms: 2, parking: 2, area: 132 },

  // --------------------------- Comercial · 5 ------------------------------
  { operation: 'Comercial', type: 'Oficina', city: 'Medellín', neighborhood: 'El Poblado', price: 620_000_000, bedrooms: 0, bathrooms: 2, parking: 2, area: 120 },
  { operation: 'Comercial', type: 'Local', city: 'Medellín', neighborhood: 'Laureles', price: 380_000_000, bedrooms: 0, bathrooms: 1, parking: 1, area: 65 },
  { operation: 'Comercial', type: 'Oficina', city: 'Envigado', neighborhood: 'Centro', price: 295_000_000, bedrooms: 0, bathrooms: 2, parking: 1, area: 88 },
  { operation: 'Comercial', type: 'Local', city: 'Sabaneta', neighborhood: 'Aves María', price: 240_000_000, bedrooms: 0, bathrooms: 1, parking: 1, area: 54 },
  { operation: 'Comercial', type: 'Oficina', city: 'Medellín', neighborhood: 'El Poblado', price: 950_000_000, bedrooms: 0, bathrooms: 3, parking: 3, area: 210 },
];

export const MOCK_PROPERTIES: readonly Property[] = SEEDS.map((seed, index) => {
  const id = index + 1;
  const code = `INT-${String(id).padStart(3, '0')}`;
  const prefixes = TITLE_PREFIX[seed.type];

  return {
    id,
    code,
    title: `${prefixes[index % prefixes.length]} en ${seed.neighborhood}`,
    operation: seed.operation,
    type: seed.type,
    city: seed.city,
    neighborhood: seed.neighborhood,
    price: seed.price,
    bedrooms: seed.bedrooms,
    bathrooms: seed.bathrooms,
    parking: seed.parking,
    area: seed.area,
    image: imageSeed(id),
    imageAlt: `${seed.type} en ${seed.neighborhood}, ${seed.city}`,
    description:
      `${seed.type} en ${seed.neighborhood}, ${seed.city}, con ${seed.bathrooms} baños y ` +
      `${seed.parking} parqueadero(s). Excelente ubicación, vías de acceso y transporte ` +
      'cercano. Documentos revisados por nuestro equipo legal.',
    published: true,
    isNew: index % 9 === 0,
    isFeatured: seed.featured === true,
  };
});
