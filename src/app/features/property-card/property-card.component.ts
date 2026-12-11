import { ChangeDetectionStrategy, Component, Input, signal } from '@angular/core';
import { RouterLink } from '@angular/router';

import { Property } from '../../core/models/property.model';

@Component({
  selector: 'app-property-card',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './property-card.component.html',
  styleUrl: './property-card.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PropertyCardComponent {
  @Input({ required: true }) property!: Property;

  readonly liked = signal(false);

  private static readonly priceFormatter = new Intl.NumberFormat('es-CO', {
    style: 'currency',
    currency: 'COP',
    maximumFractionDigits: 0,
  });

  get priceLabel(): string {
    const amount = PropertyCardComponent.priceFormatter.format(this.property.price);
    return this.property.operation === 'Arriendo' ? `${amount} / mes` : amount;
  }

  toggleLike(): void {
    this.liked.update((value) => !value);
  }

  /** Si Unsplash falla, la tarjeta cae a un placeholder estable de Picsum. */
  onImageError(event: Event): void {
    const image = event.target as HTMLImageElement;

    if (image.src.includes('picsum.photos')) {
      return;
    }

    image.src = `https://picsum.photos/seed/interbienes-${this.property.id}/900/600`;
  }
}
