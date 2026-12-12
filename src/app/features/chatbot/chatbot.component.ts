import {
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  OnDestroy,
  computed,
  inject,
  signal,
  viewChild,
} from '@angular/core';
import { RouterLink } from '@angular/router';

import { whatsappLink } from '../../core/data/contact';
import { Operation, Property } from '../../core/models/property.model';
import { PropertyService } from '../../core/services/property.service';

interface ChatMessage {
  readonly id: number;
  readonly from: 'bot' | 'user';
  readonly text: string;
  readonly property?: Property;
}

const TYPES = ['Apartamento', 'Casa', 'Oficina'] as const;
const ZONES = ['Envigado', 'El Poblado', 'Laureles', 'Sabaneta'] as const;
const OPERATIONS = ['Comprar', 'Arrendar'] as const;

/** Asistente virtual flotante con flujo guiado por botones. */
@Component({
  selector: 'app-chatbot',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './chatbot.component.html',
  styleUrl: './chatbot.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ChatbotComponent implements OnDestroy {
  private readonly properties = inject(PropertyService);
  private readonly scroller = viewChild<ElementRef<HTMLDivElement>>('scroller');

  private nextId = 1;
  private timer: number | undefined;

  readonly open = signal(false);
  readonly typing = signal(false);
  readonly step = signal(1);
  readonly messages = signal<readonly ChatMessage[]>([]);

  private readonly type = signal('');
  private readonly zone = signal('');
  private readonly operation = signal('');

  readonly whatsappHref = whatsappLink('Hola, quiero asesoría sobre un inmueble de Interbienes.');

  readonly options = computed<readonly string[]>(() => {
    switch (this.step()) {
      case 1:
        return TYPES;
      case 2:
        return ZONES;
      case 3:
        return OPERATIONS;
      case 4:
        return ['Buscar de nuevo'];
      default:
        return [];
    }
  });

  toggle(): void {
    const next = !this.open();
    this.open.set(next);

    if (next) {
      if (this.messages().length === 0) {
        this.start();
      }

      this.scrollToBottom();
    }
  }

  close(): void {
    this.open.set(false);
  }

  start(): void {
    this.clearTimer();
    this.typing.set(false);
    this.step.set(1);
    this.type.set('');
    this.zone.set('');
    this.operation.set('');
    this.messages.set([]);
    this.nextId = 1;

    this.bot('¡Hola! Soy el asistente virtual de Interbienes 👋');
    this.bot('¿Qué tipo de inmueble estás buscando?');
  }

  choose(option: string): void {
    if (this.typing()) {
      return;
    }

    if (this.step() === 4) {
      this.start();
      return;
    }

    this.user(option);

    if (this.step() === 1) {
      this.type.set(option);
    } else if (this.step() === 2) {
      this.zone.set(option);
    } else {
      this.operation.set(option);
    }

    this.think(() => this.advance());
  }

  ngOnDestroy(): void {
    this.clearTimer();
  }

  private advance(): void {
    const current = this.step();

    if (current === 1) {
      this.step.set(2);
      this.bot('¿En qué zona te gustaría vivir?');
      return;
    }

    if (current === 2) {
      this.step.set(3);
      this.bot('¿Quieres comprar o arrendar?');
      return;
    }

    this.step.set(4);
    this.resolve();
  }

  private resolve(): void {
    const wanted: Operation = this.operation() === 'Arrendar' ? 'Arriendo' : 'Venta';
    const matches = this.properties
      .published()
      .filter(
        (property) =>
          property.type === this.type() &&
          property.operation === wanted &&
          (property.city === this.zone() || property.neighborhood === this.zone()),
      );

    if (matches.length === 0) {
      this.bot(
        `No encontré ${this.type().toLowerCase()}s en ${this.zone()} para ${this.operation().toLowerCase()} 😕`,
      );
      this.bot('Prueba con otra combinación o escríbenos por WhatsApp y lo buscamos contigo.');
      return;
    }

    const first = matches[0];
    const label = matches.length === 1 ? 'propiedad' : 'propiedades';

    this.bot(`¡Genial! Encontré ${matches.length} ${label}. Aquí tienes la primera:`);
    this.bot('', first);
  }

  private bot(text: string, property?: Property): void {
    this.push({ id: this.nextId++, from: 'bot', text, property });
  }

  private user(text: string): void {
    this.push({ id: this.nextId++, from: 'user', text });
  }

  private push(message: ChatMessage): void {
    this.messages.update((list) => [...list, message]);
    this.scrollToBottom();
  }

  /** Simula que el bot "piensa" 500 ms antes de responder. */
  private think(callback: () => void): void {
    this.clearTimer();
    this.typing.set(true);

    this.timer = window.setTimeout(() => {
      this.typing.set(false);
      callback();
      this.scrollToBottom();
    }, 500);
  }

  private scrollToBottom(): void {
    window.setTimeout(() => {
      const element = this.scroller()?.nativeElement;

      if (element) {
        element.scrollTop = element.scrollHeight;
      }
    }, 40);
  }

  private clearTimer(): void {
    if (this.timer !== undefined) {
      window.clearTimeout(this.timer);
      this.timer = undefined;
    }
  }
}
