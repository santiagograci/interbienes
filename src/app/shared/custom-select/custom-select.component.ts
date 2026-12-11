import {
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  HostListener,
  Input,
  inject,
  output,
  signal,
} from '@angular/core';

/**
 * Selector personalizado que reemplaza al <select> nativo.
 *
 * Convención: la opción que coincide con `placeholder` representa "sin filtro"
 * y se emite como cadena vacía.
 */
@Component({
  selector: 'app-custom-select',
  standalone: true,
  imports: [],
  templateUrl: './custom-select.component.html',
  styleUrl: './custom-select.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CustomSelectComponent {
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);

  @Input({ required: true }) options: readonly string[] = [];

  /** Valor actual; vacío significa "sin filtro" (se muestra el placeholder). */
  @Input() selectedValue = '';

  /** Opción que actúa como "todos" y se muestra cuando no hay valor. */
  @Input() placeholder = '';

  @Input() ariaLabel = 'Seleccionar opción';

  readonly selectionChange = output<string>();

  readonly open = signal(false);

  /** Texto visible en el botón cerrado. */
  get label(): string {
    return this.selectedValue || this.placeholder || (this.options[0] ?? '');
  }

  isSelected(option: string): boolean {
    return option === (this.selectedValue || this.placeholder);
  }

  toggle(): void {
    this.open.update((value) => !value);
  }

  select(option: string): void {
    this.open.set(false);

    if (this.isSelected(option)) {
      return;
    }

    this.selectionChange.emit(option === this.placeholder ? '' : option);
  }

  @HostListener('document:pointerdown', ['$event'])
  onDocumentPointerDown(event: PointerEvent): void {
    if (!this.open()) {
      return;
    }

    const target = event.target as Node | null;

    if (target && !this.host.nativeElement.contains(target)) {
      this.open.set(false);
    }
  }

  @HostListener('document:keydown.escape')
  onEscape(): void {
    this.open.set(false);
  }
}
