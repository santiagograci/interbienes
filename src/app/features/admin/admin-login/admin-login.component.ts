import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';

import { AuthService } from '../../../core/services/auth.service';
import { LogoComponent } from '../../../shared/logo/logo.component';

/** Login simulado del panel de administración. */
@Component({
  selector: 'app-admin-login',
  standalone: true,
  imports: [ReactiveFormsModule, RouterLink, LogoComponent],
  templateUrl: './admin-login.component.html',
  styleUrl: './admin-login.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AdminLoginComponent {
  private readonly fb = inject(FormBuilder);
  private readonly auth = inject(AuthService);
  private readonly router = inject(Router);

  /** Credenciales mostradas en la pista y usadas por el acceso rápido. */
  readonly demoUser = AuthService.DEMO_USER;
  readonly demoPass = AuthService.DEMO_PASS;

  readonly form = this.fb.nonNullable.group({
    usuario: ['admin', [Validators.required]],
    clave: ['', [Validators.required, Validators.minLength(4)]],
  });

  readonly error = signal(false);

  onSubmit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const { usuario, clave } = this.form.getRawValue();

    if (this.auth.login(usuario, clave)) {
      this.error.set(false);
      void this.router.navigate(['/admin']);
      return;
    }

    this.error.set(true);
  }

  /**
   * Acceso rápido de demostración: rellena el formulario con las credenciales
   * por defecto, inicia sesión y entra al panel sin pasar por el submit.
   */
  onDemo(): void {
    this.form.setValue({
      usuario: AuthService.DEMO_USER,
      clave: AuthService.DEMO_PASS,
    });

    if (this.auth.loginDemo()) {
      this.error.set(false);
      void this.router.navigate(['/admin']);
      return;
    }

    this.error.set(true);
  }
}
