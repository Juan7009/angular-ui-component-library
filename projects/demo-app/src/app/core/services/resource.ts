import { Injectable, computed, inject, signal } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';

import { Character } from '../../models/character.model';
import { Episode } from '../../models/episode.model';
import { Location } from '../../models/location.model';
import { ApiResponse } from '../../models/api-response.model';

export type ResourceType = 'characters' | 'episodes' | 'locations';

export type StatusFilter = 'Alive' | 'Dead' | 'unknown' | null;

export type ResourceRecord = Character | Episode | Location;

@Injectable({
  providedIn: 'root'
})
export class Resource {

  private readonly http = inject(HttpClient);

  private readonly apiUrl = 'https://rickandmortyapi.com/api';

  // Estado principal
  readonly activeResource = signal<ResourceType>('characters');

  readonly activeStatus = signal<StatusFilter>(null);

  readonly records = signal<ResourceRecord[]>([]);

  readonly loading = signal<boolean>(false);

  readonly error = signal<string | null>(null);

  // Estado derivado
  readonly hasRecords = computed(() => this.records().length > 0);

  /**
   * Carga los registros del recurso seleccionado.
   */
  loadResources(): void {
    this.loading.set(true);
    this.error.set(null);

    const resource = this.activeResource();
    const status = this.activeStatus();
    const endpoint: Record<ResourceType, string> = {
      characters: 'character',
      episodes: 'episode',
      locations: 'location'
    };

    let params = new HttpParams();

    // El filtro status solamente se aplica a Characters.
    if (resource === 'characters' && status !== null) {
      params = params.set('status', status);
    }

    this.http
      .get<ApiResponse<ResourceRecord>>(
        `${this.apiUrl}/${endpoint[resource]}`,
        { params }
      )
      .subscribe({
        next: (response) => {
          this.records.set(response.results);
          this.loading.set(false);
        },
        error: () => {
          this.records.set([]);
          this.error.set(
            'No fue posible cargar los datos. Intenta nuevamente.'
          );
          this.loading.set(false);
        }
      });
  }

  /**
   * Cambia el recurso y reinicia el filtro.
   */
  setResource(resource: ResourceType): void {
    this.activeResource.set(resource);
    this.activeStatus.set(null);
    this.loadResources();
  }

  /**
   * Cambia el filtro de estado y vuelve a consultar la API.
   */
  setStatus(status: StatusFilter): void {
    this.activeStatus.set(status);
    this.loadResources();
  }
}
