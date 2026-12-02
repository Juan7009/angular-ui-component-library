# UI Component Library — Angular

Librería de componentes reutilizables desarrollada con Angular y TypeScript, acompañada de una aplicación demo que consume la API de Rick and Morty.

El proyecto demuestra la creación de componentes independientes, reutilizables y desacoplados, aplicando Angular Signals, tipado estricto y estilos con Tailwind CSS v3.

## Tecnologías utilizadas

- Angular 22
- TypeScript con configuración `strict`
- Angular Signals: `input()`, `output()` y `model()`
- Tailwind CSS v3
- Angular CLI
- Rick and Morty API
- Standalone Components
- ChangeDetectionStrategy.OnPush

## Arquitectura del proyecto

El workspace contiene dos proyectos independientes:

```text
my-workspace/
├── projects/
│   ├── ui-lib/
│   │   └── src/
│   │       ├── lib/
│   │       │   ├── button/
│   │       │   ├── card/
│   │       │   ├── select/
│   │       │   └── table/
│   │       └── public-api.ts
│   │
│   └── demo-app/
│       └── src/
│           └── app/
│               ├── core/
│               │   └── services/
│               │       └── resource.ts
│               ├── features/
│               │   └── explorer/
│               └── models/
│                   ├── character.model.ts
│                   ├── episode.model.ts
│                   ├── location.model.ts
│                   └── api-response.model.ts
│
├── angular.json
├── package.json
├── tailwind.config.js
└── tsconfig.json
```

### ui-lib

Librería que contiene cuatro componentes reutilizables:

- `ui-button`: botón configurable.
- `ui-card`: tarjeta con contenido proyectado mediante `ng-content`.
- `ui-select`: selector de opciones con binding bidireccional.
- `ui-table`: tabla genérica para mostrar registros y emitir acciones.

Los componentes se exportan mediante `public-api.ts` para que puedan consumirse desde la aplicación sin importar archivos internos.

### demo-app

Aplicación que consume la librería y presenta un explorador de personajes, episodios y ubicaciones de Rick and Morty.

La lógica de acceso a la API y el estado de la aplicación están centralizados en el servicio `Resource`, utilizando Signals.

## Instalación y ejecución

### 1. Clonar el repositorio

```bash
git clone URL_DEL_REPOSITORIO
cd my-workspace
```

### 2. Instalar dependencias

```bash
npm install
```

### 3. Construir la librería

```bash
npx ng build ui-lib
```

### 4. Ejecutar la aplicación demo

```bash
npx ng serve demo-app
```

Abrir en el navegador:

```text
http://localhost:4200/
```

### 5. Construir los proyectos

```bash
npx ng build ui-lib
npx ng build demo-app
```

Los archivos compilados se generan dentro de `dist/`.

## API de componentes

### 1. ButtonComponent — `<ui-button>`

Botón reutilizable con variantes visuales, tamaños, estado de carga y control de interacción.

| Tipo | Propiedad | Tipo | Descripción |
|---|---|---|---|
| input | label | string | Texto visible |
| input | variant | 'primary' \| 'secondary' \| 'danger' | Variante visual |
| input | size | 'sm' \| 'md' \| 'lg' | Tamaño |
| input | disabled | boolean | Deshabilita el botón |
| input | loading | boolean | Muestra spinner y bloquea el clic |
| output | clicked | void | Emite cuando se realiza un clic válido |

**Ejemplo de uso:**

```html
<ui-button
  label="Guardar"
  variant="primary"
  size="md"
  [disabled]="false"
  [loading]="false"
  (clicked)="guardar()"
/>
```

### 2. CardComponent — `<ui-card>`

Tarjeta reutilizable que permite configurar su encabezado y proyectar contenido personalizado.

| Tipo | Propiedad | Tipo | Descripción |
|---|---|---|---|
| input | title | string | Título |
| input | subtitle | string \| null | Subtítulo opcional |
| input | elevation | 'flat' \| 'raised' \| 'outlined' | Estilo visual |
| output | headerClicked | void | Evento al pulsar el encabezado |
| contenido | ng-content | — | Proyecta contenido personalizado |

**Ejemplo de uso:**

```html
<ui-card
  title="Información del personaje"
  subtitle="Detalles del registro"
  elevation="raised"
  (headerClicked)="mostrarMensaje()"
>
  <p>Contenido de la tarjeta.</p>

  <ui-button
    label="Ver más"
    variant="secondary"
  />
</ui-card>
```

### 3. SelectComponent — `<ui-select>`

Selector reutilizable que permite mostrar opciones, controlar estados de carga y mantener sincronizado el valor seleccionado.

**Interfaz SelectOption:**

```ts
export interface SelectOption {
  label: string;
  value: string;
}
```

| Tipo | Propiedad | Tipo | Descripción |
|---|---|---|---|
| input | options | SelectOption[] | Opciones disponibles |
| input | label | string | Etiqueta del selector |
| input | placeholder | string | Texto inicial |
| input | loading | boolean | Estado de carga |
| input | disabled | boolean | Bloquea la interacción |
| model | value | string \| null | Valor seleccionado |
| output | selectionChange | SelectOption | Emite la opción completa seleccionada |

**Ejemplo de uso:**

```ts
options = [
  { label: 'Characters', value: 'characters' },
  { label: 'Episodes', value: 'episodes' },
  { label: 'Locations', value: 'locations' }
];
```

```html
<ui-select
  label="Seleccionar recurso"
  placeholder="Selecciona una opción"
  [options]="options"
  [(value)]="selectedValue"
  (selectionChange)="onSelectionChange($event)"
/>
```

### 4. TableComponent — `<ui-table>`

Tabla genérica que permite representar diferentes tipos de registros sin depender de un dominio específico.

**Interfaz TableColumn:**

```ts
export interface TableColumn {
  key: string;
  header: string;
}
```

**Tipo TableAction:**

```ts
export type TableAction<T> = {
  action: 'view' | 'delete';
  row: T;
};
```

| Tipo | Propiedad | Tipo | Descripción |
|---|---|---|---|
| input | columns | TableColumn[] | Definición de columnas |
| input | rows | T[] | Registros genéricos |
| input | loading | boolean | Muestra skeleton rows |
| input | emptyMessage | string | Mensaje sin registros |
| input | errorMessage | string \| null