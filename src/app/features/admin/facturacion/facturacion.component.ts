import {
  ChangeDetectionStrategy,
  Component,
  HostListener,
  OnDestroy,
  computed,
  inject,
  signal,
} from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';

import { Invoice } from '../../../core/models/invoice.model';
import { PropertyService } from '../../../core/services/property.service';

/** CUFE simulado que devolvería la DIAN al aceptar el documento. */
const DEMO_CUFE = '89a7b6c5-d4e3-2f1a-0b9c-8d7e6f5a4b3c';

type ModalStatus = 'idle' | 'loading' | 'success';

type SimulatedAction = 'pdf' | 'xml' | 'mail';

/**
 * Módulo de facturación electrónica (solo interfaz).
 * Emite facturas de prueba con una espera simulada de 2 s.
 */
@Component({
  selector: 'app-facturacion',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './facturacion.component.html',
  styleUrl: './facturacion.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class FacturacionComponent implements OnDestroy {
  private readonly fb = inject(FormBuilder);
  private readonly properties = inject(PropertyService);

  readonly invoices = signal<readonly Invoice[]>([
    {
      id: 1,
      number: 'FAC-2026-0001',
      date: '04/12/2026',
      client: 'Juan Pérez',
      concept: 'Arriendo Apartamento INT-001',
      total: 2_500_000,
      status: 'Pagada',
      issued: true,
      cufe: DEMO_CUFE,
    },
    {
      id: 2,
      number: 'FAC-2026-0002',
      date: '09/12/2026',
      client: 'María Gómez',
      concept: 'Arriendo Casa INT-045',
      total: 4_200_000,
      status: 'Pendiente',
      issued: false,
    },
  ]);

  /** Inmuebles publicados, para el selector del formulario. */
  readonly options = this.properties.published;

  readonly modalOpen = signal(false);
  readonly status = signal<ModalStatus>('idle');
  readonly feedback = signal('');
  readonly issuedCufe = signal('');

  readonly pendingCount = computed(
    () => this.invoices().filter((invoice) => invoice.status === 'Pendiente').length,
  );

  readonly form = this.fb.nonNullable.group({
    propertyId: [0, [Validators.required, Validators.min(1)]],
    nit: ['', [Validators.required, Validators.pattern(/^\d{6,12}$/)]],
    clientName: ['', [Validators.required, Validators.minLength(3)]],
    amount: [0, [Validators.required, Validators.min(1)]],
  });

  private nextNumber = 3;
  private timer: number | undefined;
  private feedbackTimer: number | undefined;

  private readonly money = new Intl.NumberFormat('es-CO', {
    style: 'currency',
    currency: 'COP',
    maximumFractionDigits: 0,
  });

  @HostListener('document:keydown.escape')
  onEscape(): void {
    if (this.modalOpen()) {
      this.close();
    }
  }

  ngOnDestroy(): void {
    this.clearTimer();
    this.unlockScroll();
  }

  formatCop(value: number): string {
    return this.money.format(value);
  }

  /** Abre el modal vacío para una factura nueva. */
  openNew(): void {
    this.form.reset({ propertyId: 0, nit: '', clientName: '', amount: 0 });
    this.status.set('idle');
    this.issuedCufe.set('');
    this.feedback.set('');
    this.openModal();
  }

  /** Abre el modal precargado para una factura pendiente de emitir. */
  openFor(invoice: Invoice): void {
    const code = /INT-\d{3}/.exec(invoice.concept)?.[0];
    const property = code
      ? this.properties.all().find((item) => item.code === code)
      : undefined;

    this.form.reset({
      propertyId: property?.id ?? 0,
      nit: '',
      clientName: invoice.client,
      amount: invoice.total,
    });
    this.status.set('idle');
    this.issuedCufe.set('');
    this.feedback.set('');
    this.openModal();
  }

  close(): void {
    this.modalOpen.set(false);
    this.clearTimer();
    this.unlockScroll();
  }

  /** Autocompleta el monto cuando el inmueble elegido está en arriendo. */
  onPropertyChange(event: Event): void {
    const id = Number((event.target as HTMLSelectElement).value);

    this.form.controls.propertyId.setValue(id);

    const property = this.properties.byId(id);

    if (property && property.operation === 'Arriendo') {
      this.form.controls.amount.setValue(property.price);
    }
  }

  submit(): void {
    if (this.status() === 'loading') {
      return;
    }

    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    this.status.set('loading');
    this.clearTimer();

    this.timer = window.setTimeout(() => {
      const value = this.form.getRawValue();
      const property = this.properties.byId(value.propertyId);
      const now = new Date();

      const invoice: Invoice = {
        id: now.getTime(),
        number: `FAC-${now.getFullYear()}-${String(this.nextNumber++).padStart(4, '0')}`,
        date: now.toLocaleDateString('es-CO'),
        client: value.clientName,
        concept: property
          ? `${property.operation} ${property.type} ${property.code}`
          : 'Servicios inmobiliarios',
        total: value.amount,
        status: 'Pendiente',
        issued: true,
        cufe: DEMO_CUFE,
      };

      this.invoices.update((list) => [invoice, ...list]);
      this.issuedCufe.set(DEMO_CUFE);
      this.status.set('success');
      this.timer = undefined;
    }, 2000);
  }

  /** Acciones simuladas del mock: no hay backend real todavía. */
  simulate(action: SimulatedAction): void {
    const messages: Record<SimulatedAction, string> = {
      pdf: 'PDF descargado (simulado).',
      xml: 'XML enviado a la DIAN (simulado).',
      mail: 'Correo enviado al cliente (simulado).',
    };

    this.feedback.set(messages[action]);

    if (this.feedbackTimer !== undefined) {
      window.clearTimeout(this.feedbackTimer);
    }

    this.feedbackTimer = window.setTimeout(() => {
      this.feedback.set('');
      this.feedbackTimer = undefined;
    }, 2800);
  }

  private openModal(): void {
    this.modalOpen.set(true);
    document.body.style.overflow = 'hidden';
  }

  private unlockScroll(): void {
    document.body.style.overflow = '';
  }

  private clearTimer(): void {
    if (this.timer !== undefined) {
      window.clearTimeout(this.timer);
      this.timer = undefined;
    }
  }
}
