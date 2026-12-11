import { Operation, PropertyType } from './property.model';

/** Criterios que el buscador emite al enviar el formulario. */
export interface SearchCriteria {
  readonly operation: Operation | 'Comercial';
  readonly location: string;
  readonly type: PropertyType | '';
  readonly price: string;
}
