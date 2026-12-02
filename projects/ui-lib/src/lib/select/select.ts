import {
  ChangeDetectionStrategy,
  Component,
  input,
  model,
  output,
} from '@angular/core';

/** Representa una opción disponible en el select. */
export interface SelectOption {
  label: string;
  value: string;
}

@Component({
  selector: 'ui-select',
  standalone: true,
  imports: [],
  templateUrl: './select.html',
  styleUrl: './select.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SelectComponent {
  /** Opciones disponibles para seleccionar. */
  options = input<SelectOption[]>([]);

  /** Etiqueta visible del select. */
  label = input<string>('');

  /** Texto mostrado cuando no hay selección. */
  placeholder = input<string>('Selecciona una opción');

  /** Indica si las opciones están cargando. */
  loading = input<boolean>(false);

  /** Bloquea la interacción con el select. */
  disabled = input<boolean>(false);

  /** Valor seleccionado con binding bidireccional. */
  value = model<string | null>(null);

  /** Emite la opción completa cuando cambia la selección. */
  selectionChange = output<SelectOption>();

  /**
   * Actualiza el valor y emite la opción seleccionada.
   */
  handleChange(event: Event): void {
    const selectedValue = (event.target as HTMLSelectElement).value;

    if (!selectedValue) {
      this.value.set(null);
      return;
    }

    const selectedOption = this.options().find(
      (option) => option.value === selectedValue,
    );

    if (selectedOption) {
      this.value.set(selectedOption.value);
      this.selectionChange.emit(selectedOption);
    }
  }
}
