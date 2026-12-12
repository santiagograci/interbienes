import { ChangeDetectionStrategy, Component, OnInit, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';

import { PageHeaderComponent } from '../../shared/page-header/page-header.component';
import { PageLoaderComponent } from '../../shared/page-loader/page-loader.component';

type FieldName = 'nombre' | 'telefono' | 'email' | 'tipoInmueble' | 'ciudad';

@Component({
  selector: 'app-consignar',
  standalone: true,
  imports: [ReactiveFormsModule, PageHeaderComponent, PageLoaderComponent],
  templateUrl: './consignar.component.html',
  styleUrl: './consignar.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ConsignarComponent implements OnInit {
  readonly loading = signal(true);

  ngOnInit(): void {
    window.setTimeout(() => this.loading.set(false), 1500);
  }

  private readonly fb = inject(FormBuilder);

  readonly tiposInmueble: readonly string[] = [
    'Apartamento',
    'Casa',
    'Apartaestudio',
    'Oficina',
    'Local',
    'Lote',
  ];

  readonly ciudades: readonly string[] = [
    'Bogotá',
    'Medellín',
    'Envigado',
    'Cali',
    'Cartagena',
    'Barranquilla',
    'Chía',
  ];

  readonly beneficios: readonly string[] = [
    'Fotografía, video y recorrido 360° incluidos',
    'Publicación en los principales portales del país',
    'Estudio de títulos, avalúo y revisión legal',
  ];

  readonly form = this.fb.nonNullable.group({
    nombre: ['', [Validators.required, Validators.minLength(3)]],
    telefono: ['', [Validators.required, Validators.pattern(/^[+\d][\d\s()-]{6,17}$/)]],
    email: ['', [Validators.required, Validators.email]],
    tipoInmueble: ['', Validators.required],
    ciudad: ['', Validators.required],
  });

  readonly enviado = signal(false);

  private readonly mensajes: Record<FieldName, Record<string, string>> = {
    nombre: {
      required: 'Ingresa tu nombre completo.',
      minlength: 'El nombre debe tener al menos 3 caracteres.',
    },
    telefono: {
      required: 'Ingresa un teléfono de contacto.',
      pattern: 'Usa un formato válido, por ejemplo +57 601 745 0200.',
    },
    email: {
      required: 'Ingresa tu correo electrónico.',
      email: 'Escribe un correo válido, por ejemplo nombre@correo.com.',
    },
    tipoInmueble: { required: 'Selecciona el tipo de inmueble.' },
    ciudad: { required: 'Selecciona la ciudad del inmueble.' },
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
    this.form.reset();
  }

  registrarOtro(): void {
    this.enviado.set(false);
  }
}
