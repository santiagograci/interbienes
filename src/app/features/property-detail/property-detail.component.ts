import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';

import { whatsappLink } from '../../core/data/contact';
import { galleryFor } from '../../core/data/mock-properties';
import { Property } from '../../core/models/property.model';
import { PropertyService } from '../../core/services/property.service';

/** Ficha completa de un inmueble: galería, datos, descripción y CTA de visita. */
@Component({
  selector: 'app-property-detail',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './property-detail.component.html',
  styleUrl: './property-detail.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PropertyDetailComponent {
  private readonly route = inject(ActivatedRoute);
  private readonly properties = inject(PropertyService);

  readonly property: Property | undefined = this.properties.byId(
    Number(this.route.snapshot.paramMap.get('id')),
  );

  readonly gallery: readonly string[] = this.property ? galleryFor(this.property.id) : [];

  readonly activeImage = signal(this.gallery[0] ?? '');

  /** Ruta del listado al que pertenece el inmueble (para el botón Volver). */
  readonly listRoute: string = this.property
    ? this.property.operation === 'Arriendo'
      ? '/arrendar'
      : this.property.operation === 'Comercial'
        ? '/comercial'
        : '/comprar'
    : '/comprar';

  readonly priceLabel = this.property ? this.formatPrice(this.property) : '';

  readonly visitHref = this.property
    ? whatsappLink(
        `Hola, quiero agendar una visita al inmueble ${this.property.code} (${this.property.title}).`,
      )
    : whatsappLink('Hola, quiero agendar una visita a un inmueble de Interbienes.');

  readonly mapsHref = this.property
    ? `https://maps.google.com/?q=${encodeURIComponent(
        `${this.property.neighborhood}, ${this.property.city}, Colombia`,
      )}`
    : 'https://maps.google.com/';

  get description(): string {
    const property = this.property;

    if (!property) {
      return '';
    }

    if (property.description) {
      return property.description;
    }

    const rooms = property.bedrooms > 0 ? `, ${property.bedrooms} habitaciones` : '';

    return (
      `${property.title}. ${property.type} de ${property.area} m² en ` +
      `${property.neighborhood}, ${property.city}, con ${property.bathrooms} baños${rooms} ` +
      `y ${property.parking} parqueadero(s). Publicado en ${property.operation.toLowerCase()} ` +
      'por Interbienes, con revisión de documentos, avalúo y acompañamiento legal incluido.'
    );
  }

  selectImage(image: string): void {
    this.activeImage.set(image);
  }

  private formatPrice(property: Property): string {
    const amount = new Intl.NumberFormat('es-CO', {
      style: 'currency',
      currency: 'COP',
      maximumFractionDigits: 0,
    }).format(property.price);

    return property.operation === 'Arriendo' ? `${amount} / mes` : amount;
  }
}
