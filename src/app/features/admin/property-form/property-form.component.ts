import { ChangeDetectionStrategy, Component, OnInit, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';

import { City, Operation, PropertyType } from '../../../core/models/property.model';
import { PropertyDraft, PropertyService } from '../../../core/services/property.service';

/** Alta y edición de inmuebles del panel. */
@Component({
  selector: 'app-property-form',
  standalone: true,
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './property-form.component.html',
  styleUrl: './property-form.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PropertyFormComponent implements OnInit {
  private readonly fb = inject(FormBuilder);
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly properties = inject(PropertyService);

  private readonly editId: number | null = this.parseId();

  readonly isEdit = this.editId !== null;
  readonly heading = this.isEdit ? 'Editar inmueble' : 'Nuevo inmueble';

  readonly types: readonly PropertyType[] = [
    'Apartamento',
    'Casa',
    'Apartaestudio',
    'Oficina',
    'Local',
  ];

  readonly operations: readonly Operation[] = ['Venta', 'Arriendo', 'Comercial'];

  readonly cities: readonly City[] = [
    'Envigado',
    'Sabaneta',
    'Itagüí',
    'Bello',
    'Medellín',
    'Llanogrande',
  ];

  readonly form = this.fb.nonNullable.group({
    title: ['', [Validators.required, Validators.minLength(6)]],
    code: ['', [Validators.required, Validators.pattern(/^INT-\d{3}$/)]],
    type: ['Casa' as PropertyType, Validators.required],
    operation: ['Venta' as Operation, Validators.required],
    city: ['Envigado' as City, Validators.required],
    neighborhood: ['', [Validators.required]],
    price: [0, [Validators.required, Validators.min(1)]],
    bedrooms: [0, [Validators.required, Validators.min(0)]],
    bathrooms: [0, [Validators.required, Validators.min(0)]],
    parking: [0, [Validators.required, Validators.min(0)]],
    area: [0, [Validators.required, Validators.min(1)]],
    image: ['', [Validators.required]],
    description: ['', [Validators.required, Validators.minLength(20)]],
    published: [true],
    isFeatured: [false],
  });

  ngOnInit(): void {
    const id = this.editId;

    if (id === null) {
      this.form.controls.code.setValue(this.nextCode());
      return;
    }

    const property = this.properties.byId(id);

    if (!property) {
      void this.router.navigate(['/admin']);
      return;
    }

    this.form.patchValue({
      title: property.title,
      code: property.code,
      type: property.type,
      operation: property.operation,
      city: property.city,
      neighborhood: property.neighborhood,
      price: property.price,
      bedrooms: property.bedrooms,
      bathrooms: property.bathrooms,
      parking: property.parking,
      area: property.area,
      image: property.image,
      description: property.description ?? '',
      published: property.published,
      isFeatured: property.isFeatured ?? false,
    });
  }

  get preview(): string {
    return this.form.controls.image.value;
  }

  onSubmit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const draft: PropertyDraft = this.form.getRawValue();

    if (this.editId === null) {
      this.properties.create(draft);
    } else {
      this.properties.update(this.editId, draft);
    }

    void this.router.navigate(['/admin']);
  }

  cancel(): void {
    void this.router.navigate(['/admin']);
  }

  private nextCode(): string {
    const next = this.properties.all().reduce((max, item) => Math.max(max, item.id), 0) + 1;

    return `INT-${String(next).padStart(3, '0')}`;
  }

  private parseId(): number | null {
    const raw = this.route.snapshot.paramMap.get('id');
    const id = raw ? Number(raw) : Number.NaN;

    return Number.isFinite(id) && id > 0 ? id : null;
  }
}
