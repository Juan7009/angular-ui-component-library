import {
  ChangeDetectionStrategy,
  Component,
  input,
  output,
} from '@angular/core';

type CardElevation = 'flat' | 'raised' | 'outlined';

@Component({
  selector: 'ui-card',
  standalone: true,
  imports: [],
  templateUrl: './card.html',
  styleUrl: './card.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CardComponent {
  /** Título del encabezado de la tarjeta. */
  title = input<string>('');

  /** Subtítulo opcional de la tarjeta. */
  subtitle = input<string | null>(null);

  /** Estilo visual de elevación de la tarjeta. */
  elevation = input<CardElevation>('raised');

  /** Evento emitido al pulsar el encabezado. */
  headerClicked = output<void>();

  /** Gestiona el clic sobre el encabezado. */
  handleHeaderClick(): void {
    this.headerClicked.emit();
  }
}
