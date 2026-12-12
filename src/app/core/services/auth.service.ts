import { Injectable, signal } from '@angular/core';

const STORAGE_KEY = 'interbienes-admin-session';

/** Login simulado del panel de administración (admin / 1234). */
@Injectable({ providedIn: 'root' })
export class AuthService {
private static readonly USER = 'admin@interbienes.com.co'; // O solo 'interbienes'
private static readonly PASS = 'Interbienes2026*'; // Una clave difícil de adivinar

  private readonly session = signal<boolean>(this.read());

  readonly isLoggedIn = this.session.asReadonly();

  login(usuario: string, clave: string): boolean {
    const valid = usuario.trim() === AuthService.USER && clave === AuthService.PASS;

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
