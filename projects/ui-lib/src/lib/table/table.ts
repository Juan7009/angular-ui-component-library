import {
  ChangeDetectionStrategy,
  Component,
  input,
  output,
} from '@angular/core';

/** Define una columna de la tabla. */
export interface TableColumn {
  key: string;
  header: string;
}

/** Define las acciones disponibles en la tabla. */
export type TableAction<T> = {
  action: 'view' | 'delete';
  row: T;
};

@Component({
  selector: 'ui-table',
  standalone: true,
  imports: [],
  templateUrl: './table.html',
  styleUrl: './table.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TableComponent<T> {
  /** Columnas que se mostrarán en la tabla. */
  columns = input<TableColumn[]>([]);

  /** Registros genéricos que se renderizarán. */
  rows = input<T[]>([]);

  /** Indica si la tabla está cargando información. */
  loading = input<boolean>(false);

  /** Mensaje que aparece cuando no existen registros. */
  emptyMessage = input<string>('No hay registros disponibles.');

  /** Mensaje de error de red. */
  errorMessage = input<string | null>(null);

  /** Emite las acciones realizadas sobre un registro. */
  actionTriggered = output<TableAction<T>>();

  /**
   * Obtiene el valor de una propiedad del registro.
   */
  getCellValue(row: T, key: string): string {
    const record = row as unknown as Record<string, unknown>;
    const value = record[key];

    if (value === null || value === undefined) {
      return '—';
    }

    if (typeof value === 'object') {
      return JSON.stringify(value);
    }

    return String(value);
  }

  /** Emite la acción de visualizar un registro. */
  viewRow(row: T): void {
    this.actionTriggered.emit({
      action: 'view',
      row,
    });
  }

  /** Emite la acción de eliminar un registro. */
  deleteRow(row: T): void {
    this.actionTriggered.emit({
      action: 'delete',
      row,
    });
  }
}
