import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';

import { PageHeaderComponent } from '../../shared/page-header/page-header.component';

type FieldName = 'nombre' | 'correo' | 'tipoSolicitud' | 'mensaje';

interface ContactDatum {
  readonly label: string;
  readonly value: string;
  readonly href: string | null;
}

@Component({
  selector: 'app-contacto',
  standalone: true,
  imports: [ReactiveFormsModule, PageHeaderComponent],
  templateUrl: './contacto.component.html',
  styleUrl: './contacto.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ContactoComponent {
  private readonly fb = inject(FormBuilder);

  readonly tiposSolicitud: readonly string[] = ['Petición', 'Queja', 'Reclamo', 'Sugerencia'];

  /** Datos reales de la compañía. */
  readonly datos: readonly ContactDatum[] = [
    {
      label: 'Dirección',
      value: 'Carrera 43 A #27 A Sur 86, C. E. La Casona, Of. 302-4',
      href: 'https://maps.google.com/?q=Carrera+43A+%2327A+Sur+86,+Centro+Ejecutivo+La+Casona,+Envigado,+Antioquia',
    },
    {
      label: 'Ciudad',
      value: 'Envigado, Antioquia, Colombia',
      href: 'https://maps.google.com/?q=Carrera+43A+%2327A+Sur+86,+Centro+Ejecutivo+La+Casona,+Envigado,+Antioquia',
    },
    {
      label: 'Celular / WhatsApp',
      value: '1573243004220',
      href: 'tel:1573243004220',
    },
    { label: 'Teléfono fijo', value: '+57 604 322 1922', href: 'tel:+576043221922' },
    {
      label: 'Correo',
      value: 'inmobiliaria@interbienes.co',
      href: 'mailto:inmobiliaria@interbienes.co',
    },
    { label: 'Horario', value: 'Lunes a viernes · 8:00 a 18:00', href: null },
  ];

  readonly form = this.fb.nonNullable.group({
    nombre: ['', [Validators.required, Validators.minLength(3)]],
    correo: ['', [Validators.required, Validators.email]],
    tipoSolicitud: ['Petición', Validators.required],
    mensaje: ['', [Validators.required, Validators.minLength(15)]],
  });

  readonly enviado = signal(false);

  private readonly mensajes: Record<FieldName, Record<string, string>> = {
    nombre: {
      required: 'Ingresa tu nombre completo.',
      minlength: 'El nombre debe tener al menos 3 caracteres.',
    },
    correo: {
      required: 'Ingresa tu correo electrónico.',
      email: 'Escribe un correo válido, por ejemplo nombre@correo.com.',
    },
    tipoSolicitud: { required: 'Selecciona el tipo de solicitud.' },
    mensaje: {
      required: 'Cuéntanos en qué podemos ayudarte.',
      minlength: 'El mensaje debe tener al menos 15 caracteres.',
    },
  };

  /** Devuelve el mensaje del primer error visible del campo, o null si está limpio. */
  errorFor(field: FieldName): string | null {
    const control = this.form.controls[field];

    if (!control.touched || control.valid) {
      return null;
    }

    for (const rule of Object.keys(control.errors ?? {})) {
      const message = this.mensajes[field][rule];

      if (message) {
        return message;
      }
    }

    return 'Revisa este campo.';
  }

  onSubmit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    this.enviado.set(true);
    this.form.reset({ tipoSolicitud: 'Petición' });
  }

  enviarOtro(): void {
    this.enviado.set(false);
  }
}
