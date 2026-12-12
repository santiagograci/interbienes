import { Injectable, signal } from '@angular/core';

const STORAGE_KEY = 'interbienes-admin-session';

/** Login simulado del panel de administración. */
@Injectable({ providedIn: 'root' })
export class AuthService {
  /** Credenciales por defecto; también las usa el acceso rápido de demostración. */
  static readonly DEMO_USER = 'admin@interbienes.com.co';
  static readonly DEMO_PASS = 'Interbienes2026*';

  private readonly session = signal<boolean>(this.read());

  readonly isLoggedIn = this.session.asReadonly();

  login(usuario: string, clave: string): boolean {
    const valid = usuario.trim() === AuthService.DEMO_USER && clave === AuthService.DEMO_PASS;

    if (valid) {
      this.session.set(true);

      try {
        localStorage.setItem(STORAGE_KEY, '1');
      } catch {
        // Sin almacenamiento la sesión dura lo que la pestaña.
      }
    }

    return valid;
  }

  /** Acceso rápido para demos: entra con las credenciales por defecto. */
  loginDemo(): boolean {
    return this.login(AuthService.DEMO_USER, AuthService.DEMO_PASS);
  }

  logout(): void {
    this.session.set(false);

    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Nada que limpiar.
    }
  }

  private read(): boolean {
    try {
      return localStorage.getItem(STORAGE_KEY) === '1';
    } catch {
      return false;
    }
  }
}
