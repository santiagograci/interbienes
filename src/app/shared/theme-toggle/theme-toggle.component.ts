import { ChangeDetectionStrategy, Component, signal } from '@angular/core';

const STORAGE_KEY = 'interbienes-theme';
const DARK_CLASS = 'dark-theme';

/**
 * Alterna entre tema claro y oscuro.
 * La clase se aplica en <html> (para los estilos globales y el color-scheme)
 * y se replica en <body> para que también esté disponible ahí.
 */
@Component({
  selector: 'app-theme-toggle',
  standalone: true,
  imports: [],
  templateUrl: './theme-toggle.component.html',
  styleUrl: './theme-toggle.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ThemeToggleComponent {
  /** Arranca con el estado que dejó el script de index.html (o el sistema). */
  readonly isDark = signal(document.documentElement.classList.contains(DARK_CLASS));

  constructor() {
    this.applyClass(this.isDark());
  }

  toggle(): void {
    const next = !this.isDark();

    this.isDark.set(next);
    this.applyClass(next);

    try {
      localStorage.setItem(STORAGE_KEY, next ? 'dark' : 'light');
    } catch {
      // Almacenamiento no disponible (modo privado): el cambio sigue aplicando.
    }
  }

  private applyClass(dark: boolean): void {
    document.documentElement.classList.toggle(DARK_CLASS, dark);
    document.body.classList.toggle(DARK_CLASS, dark);
  }
}
