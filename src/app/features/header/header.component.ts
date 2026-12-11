import { ChangeDetectionStrategy, Component, HostListener, signal } from '@angular/core';

import { LogoComponent } from '../../shared/logo/logo.component';

interface NavLink {
  readonly id: string;
  readonly label: string;
  readonly href: string;
}

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [LogoComponent],
  templateUrl: './header.component.html',
  styleUrl: './header.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HeaderComponent {
  readonly navLinks: readonly NavLink[] = [
    { id: 'comprar', label: 'Comprar', href: '#propiedades' },
    { id: 'arrendar', label: 'Arrendar', href: '#propiedades' },
    { id: 'consignar', label: 'Consignar', href: '#consignar' },
    { id: 'nosotros', label: 'Nosotros', href: '#nosotros' },
    { id: 'contacto', label: 'Contacto', href: '#contacto' },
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
