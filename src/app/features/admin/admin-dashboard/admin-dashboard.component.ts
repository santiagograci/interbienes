import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { Router, RouterLink } from '@angular/router';

import { Property } from '../../../core/models/property.model';
import { AuthService } from '../../../core/services/auth.service';
import { PropertyService } from '../../../core/services/property.service';
import { FacturacionComponent } from '../facturacion/facturacion.component';

type AdminTab = 'inmuebles' | 'facturacion';

/** Panel de administración: inventario y facturación electrónica. */
@Component({
  selector: 'app-admin-dashboard',
  standalone: true,
  imports: [RouterLink, FacturacionComponent],
  templateUrl: './admin-dashboard.component.html',
  styleUrl: './admin-dashboard.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AdminDashboardComponent {
  private readonly properties = inject(PropertyService);
  private readonly auth = inject(AuthService);
  private readonly router = inject(Router);

  readonly rows = this.properties.all;
  readonly stats = this.properties.stats;
  readonly pendingDelete = signal<number | null>(null);
  readonly tab = signal<AdminTab>('inmuebles');

  private readonly priceFormatter = new Intl.NumberFormat('es-CO', {
    style: 'currency',
    currency: 'COP',
    maximumFractionDigits: 0,
  });

  priceLabel(property: Property): string {
    const amount = this.priceFormatter.format(property.price);

    return property.operation === 'Arriendo' ? `${amount} / mes` : amount;
  }

  askDelete(id: number): void {
    this.pendingDelete.set(id);
  }

  cancelDelete(): void {
    this.pendingDelete.set(null);
  }

  confirmDelete(id: number): void {
    this.properties.remove(id);
    this.pendingDelete.set(null);
  }

  resetDemo(): void {
    this.properties.reset();
    this.pendingDelete.set(null);
  }

  logout(): void {
    this.auth.logout();
    void this.router.navigate(['/admin/login']);
  }
}
