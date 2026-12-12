import { ChangeDetectionStrategy, Component, OnInit, signal } from '@angular/core';

import { PageLoaderComponent } from '../../shared/page-loader/page-loader.component';

type ShareId = 'facebook' | 'twitter' | 'linkedin';

interface ShareLink {
  readonly id: ShareId;
  readonly label: string;
  readonly href: string;
}

/**
 * Sección "Pagos Online" con la pasarela aliada Palomma.
 * Los botones abren el portal de pagos en una pestaña nueva.
 */
@Component({
  selector: 'app-pagos',
  standalone: true,
  imports: [PageLoaderComponent],
  templateUrl: './pagos.component.html',
  styleUrl: './pagos.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PagosComponent implements OnInit {
  /** Portal de pagos de Palomma para Interbienes. */
  readonly payUrl = 'https://pagos.palomma.com/interbienes/auth/login';
  readonly portalUrl = 'https://pagos.palomma.com/interbienes/auth/login';

  readonly palommaLogo =
    'https://cdn.prod.website-files.com/6580aa8c73b71ab30600ffd6/6581a55b0efd9509e9cc68f0_Brand-palomma.svg';

  readonly logoFailed = signal(false);
  readonly copied = signal(false);
  readonly loading = signal(true);

  /** URL que se comparte (la página actual). */
  private readonly shareTarget = encodeURIComponent(window.location.href);
  private readonly shareText = encodeURIComponent(
    'Pagos y servicios inmobiliarios de Interbienes en Envigado',
  );

  readonly shareLinks: readonly ShareLink[] = [
    {
      id: 'facebook',
      label: 'Compartir en Facebook',
      href: `https://www.facebook.com/sharer/sharer.php?u=${this.shareTarget}`,
    },
    {
      id: 'twitter',
      label: 'Compartir en Twitter',
      href: `https://twitter.com/intent/tweet?url=${this.shareTarget}&text=${this.shareText}`,
    },
    {
      id: 'linkedin',
      label: 'Compartir en LinkedIn',
      href: `https://www.linkedin.com/sharing/share-offsite/?url=${this.shareTarget}`,
    },
  ];

  ngOnInit(): void {
    window.setTimeout(() => this.loading.set(false), 1500);
  }

  /** Copia el enlace al portapapeles; si el navegador no lo permite, abre el correo. */
  async copyLink(): Promise<void> {
    try {
      await navigator.clipboard.writeText(decodeURIComponent(this.shareTarget));
      this.copied.set(true);
      window.setTimeout(() => this.copied.set(false), 2400);
    } catch {
      window.open(`mailto:?subject=Interbienes&body=${this.shareTarget}`, '_blank');
    }
  }
}
