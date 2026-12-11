import { ChangeDetectionStrategy, Component, HostListener, signal } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';

import { LogoComponent } from '../../shared/logo/logo.component';
import { ThemeToggleComponent } from '../../shared/theme-toggle/theme-toggle.component';

interface NavLink {
  readonly id: string;
  readonly label: string;
  readonly path: string;
}

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [RouterLink, RouterLinkActive, LogoComponent, ThemeToggleComponent],
  templateUrl: './header.component.html',
  styleUrl: './header.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HeaderComponent {
  readonly navLinks: readonly NavLink[] = [
    { id: 'comprar', label: 'Comprar', path: '/comprar' },
    { id: 'arrendar', label: 'Arrendar', path: '/arrendar' },
    { id: 'consignar', label: 'Consignar', path: '/consignar' },
    { id: 'nosotros', label: 'Nosotros', path: '/nosotros' },
    { id: 'pagos', label: 'Pagos en Línea', path: '/pagos' },
    { id: 'contacto', label: 'Contacto', path: '/contacto' },
  ];

  readonly menuOpen = signal(false);
  readonly scrolled = signal(false);

  @HostListener('window:scroll', [])
  onWindowScroll(): void {
    this.scrolled.set(window.scrollY > 8);
  }

  toggleMenu(): void {
    this.menuOpen.update((open) => !open);
  }

  closeMenu(): void {
    this.menuOpen.set(false);
  }
}
