export type InvoiceStatus = 'Pagada' | 'Pendiente';

/** Factura electrónica simulada del módulo de facturación. */
export interface Invoice {
  readonly id: number;
  readonly number: string;
  readonly date: string;
  readonly client: string;
  readonly concept: string;
  readonly total: number;
  readonly status: InvoiceStatus;
  /** Si ya se emitió ante la DIAN (tiene PDF y XML). */
  readonly issued: boolean;
  readonly cufe?: string;
}
