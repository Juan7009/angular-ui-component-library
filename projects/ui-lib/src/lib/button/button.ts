
import {
  ChangeDetectionStrategy,
  Component,
  input,
  output,
} from '@angular/core';

type ButtonVariant = 'primary' | 'secondary' | 'danger';
type ButtonSize = 'sm' | 'md' | 'lg';

@Component({
  selector: 'ui-button',
  standalone: true,
  imports: [],
  templateUrl: './button.html',
  styleUrl: './button.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ButtonComponent {
  /** Texto visible del botón. */
  label = input<string>('');

  /** Variante visual del botón. */
  variant = input<ButtonVariant>('primary');

  /** Tamaño del botón. */
  size = input<ButtonSize>('md');

  /** Indica si el botón está deshabilitado. */
  disabled = input<boolean>(false);

  /** Indica si el botón está cargando. */
  loading = input<boolean>(false);

  /** Emite cuando el botón recibe un clic válido. */
  clicked = output<void>();

  /**
   * Emite el evento únicamente si el botón
   * no está deshabilitado ni cargando.
   */
  handleClick(): void {
    if (this.disabled() || this.loading()) {
      return;
    }

    this.clicked.emit();
  }
}
