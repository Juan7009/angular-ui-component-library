
import {
  Component,
  ChangeDetectionStrategy,
  OnInit,
  computed,
  inject,
  signal,
} from '@angular/core';

import {
  ButtonComponent,
  CardComponent,
  SelectComponent,
  TableComponent,
  SelectOption,
  TableColumn,
  TableAction
} from 'ui-lib';

import {
  Resource,
  ResourceRecord,
  ResourceType,
  StatusFilter
} from '../../core/services/resource';

import { TitleCasePipe } from '@angular/common';

@Component({
  selector: 'app-explorer',
  standalone: true,
  imports: [
    ButtonComponent,
    CardComponent,
    SelectComponent,
    TableComponent,
    TitleCasePipe
  ],
  templateUrl: './explorer.html',
  styleUrl: './explorer.css',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class Explorer implements OnInit {

  readonly resource = inject(Resource);

  // Recurso seleccionado
  readonly resourceOptions: SelectOption[] = [
    { label: 'Characters', value: 'characters' },
    { label: 'Episodes', value: 'episodes' },
    { label: 'Locations', value: 'locations' }
  ];

  // Filtros disponibles
  readonly statusOptions: SelectOption[] = [
    { label: 'Alive', value: 'Alive' },
    { label: 'Dead', value: 'Dead' },
    { label: 'Unknown', value: 'unknown' }
  ];

  // Registro seleccionado para el modal
  readonly selectedRecord = signal<ResourceRecord | null>(null);

  // Columnas dinámicas según el recurso
  readonly columns = computed<TableColumn[]>(() => {
    switch (this.resource.activeResource()) {
      case 'characters':
        return [
          { key: 'id', header: 'ID' },
          { key: 'name', header: 'Nombre' },
          { key: 'status', header: 'Estado' },
          { key: 'species', header: 'Especie' },
          { key: 'gender', header: 'Género' }
        ];

      case 'episodes':
        return [
          { key: 'id', header: 'ID' },
          { key: 'name', header: 'Nombre' },
          { key: 'episode', header: 'Episodio' },
          { key: 'air_date', header: 'Fecha de emisión' }
        ];

      case 'locations':
        return [
          { key: 'id', header: 'ID' },
          { key: 'name', header: 'Nombre' },
          { key: 'type', header: 'Tipo' },
          { key: 'dimension', header: 'Dimensión' }
        ];
    }
  });

  // Datos del registro seleccionado para mostrar en el modal
  readonly detailEntries = computed(() => {
    const record = this.selectedRecord();

    if (!record) {
      return [];
    }

    return Object.entries(record).map(([key, value]) => ({
      key,
      value: this.formatValue(value)
    }));
  });

  ngOnInit(): void {
    this.resource.loadResources();
  }

  /**
   * Cambia el recurso activo.
   */
  onResourceChange(option: SelectOption): void {
    const value = option.value;

    if (
      value === 'characters' ||
      value === 'episodes' ||
      value === 'locations'
    ) {
      this.selectedRecord.set(null);
      this.resource.setResource(value as ResourceType);
    }
  }

  /**
   * Aplica el filtro de estado.
   */
  onStatusChange(option: SelectOption): void {
    const value = option.value;

    if (
      value === 'Alive' ||
      value === 'Dead' ||
      value === 'unknown'
    ) {
      this.resource.setStatus(value as StatusFilter);
    }
  }

  /**
   * Gestiona las acciones emitidas por la tabla.
   */
  onTableAction(event: TableAction<ResourceRecord>): void {
    if (event.action === 'view') {
      this.selectedRecord.set(event.row);
      return;
    }

    if (event.action === 'delete') {
      const confirmed = window.confirm(
        `¿Deseas eliminar el registro "${event.row.name}"?`
      );

      if (confirmed) {
        this.resource.records.update(records =>
          records.filter(record => record.id !== event.row.id)
        );
      }
    }
  }

  /**
   * Cierra el modal de detalles.
   */
  closeDetail(): void {
    this.selectedRecord.set(null);
  }

  /**
   * Convierte los valores del registro a texto.
   */
  
  private formatValue(value: unknown): string {
    if (value === null || value === undefined || value === '') {
      return '—';
    }

    if (Array.isArray(value)) {
      return `${value.length} registros relacionados`;
    }

    if (typeof value === 'object') {
      const data = value as Record<string, unknown>;

      if (typeof data['name'] === 'string') {
        return data['name'];
      }

      return JSON.stringify(value);
    }

    return String(value);
  }

}
