import { ChangeDetectionStrategy, Component, Input } from '@angular/core';

/** Cabecera común de las páginas internas (listados, consignación, nosotros, contacto). */
@Component({
  selector: 'app-page-header',
  standalone: true,
  imports: [],
  templateUrl: './page-header.component.html',
  styleUrl: './page-header.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PageHeaderComponent {
  @Input({ required: true }) title!: string;
  @Input() eyebrow = '';
  @Input() lead = '';
}
