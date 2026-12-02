# Bitácora de desarrollo — UI Component Library

## 1. Descripción del proyecto

Desarrollo de una librería de componentes reutilizables con Angular y TypeScript, acompañada de una aplicación demo que consume la API de Rick and Morty.

El proyecto se organizó en dos aplicaciones independientes dentro de un mismo workspace:

- `ui-lib`: librería de componentes.
- `demo-app`: aplicación que consume y demuestra los componentes.

## 2. Decisiones de desarrollo

### 2.1. Estructura del workspace

Se decidió separar la librería de la aplicación demo para mantener los componentes independientes del dominio de Rick and Morty.

### 2.2. Angular Signals

Se utilizaron `input()`, `output()` y `model()` para la comunicación entre componentes.

También se implementaron Signals en el servicio `Resource` para centralizar el estado de la aplicación.

### 2.3. Componentes reutilizables

Se desarrollaron cuatro componentes:

- Button: permite configurar variantes, tamaños y estados de carga.
- Card: permite proyectar contenido mediante `ng-content`.
- Select: permite seleccionar opciones y sincronizar el valor.
- Table: utiliza genéricos para representar diferentes tipos de registros.

### 2.4. Gestión de datos

Se creó el servicio `Resource` para realizar las peticiones HTTP y administrar los recursos, filtros, registros, estados de carga y errores.

Se definieron interfaces independientes para Character, Episode y Location.

### 2.5. Estilos

Se utilizó Tailwind CSS v3 para construir una interfaz responsiva inspirada en el universo de Rick and Morty.

### 2.6. Tipado estricto

Se configuró `strict: true` en el `tsconfig.json` principal y se verificó que tanto `ui-lib` como `demo-app` heredaran esta configuración.

También se revisó el código fuente para comprobar que no existieran usos de `any`.

## 3. Retos y soluciones

| Reto | Solución |
|---|---|
| Separar correctamente la librería y la aplicación demo | Se organizaron ambos proyectos dentro del workspace de Angular. |
| Mantener los componentes independientes | Se utilizaron inputs, outputs y model de Signals. |
| Mostrar diferentes recursos en una misma tabla | Se implementó `TableComponent<T>` con tipado genérico. |
| Centralizar las peticiones y el estado | Se creó el servicio `Resource` utilizando Signals. |
| Reiniciar el filtro al cambiar de recurso | Se actualizó el estado del filtro desde el servicio. |
| Mostrar los detalles de los registros | Se implementó un modal utilizando `ui-card` y contenido proyectado. |
| Controlar la eliminación de registros | Se agregó confirmación antes de actualizar el estado local. |
| Cumplir con TypeScript estricto | Se agregó `strict: true` y se verificó su herencia en ambos proyectos. |

## 4. Verificaciones realizadas

Se realizaron las siguientes comprobaciones:

- Verificación de los exports de `public-api.ts`.
- Comprobación de ausencia de `any` en los directorios fuente.
- Verificación de `strict: true` en los dos proyectos.
- Ejecución de la aplicación y consulta de la API.
- Cambio entre personajes, episodios y ubicaciones.
- Comprobación del filtro por estado.
- Visualización del modal de detalles.
- Comprobación de la confirmación y eliminación local de registros.

### Compilación final

Se ejecutaron los siguientes comandos:

```bash
npx ng build ui-lib
npx ng build demo-app
```

Resultado: ambos proyectos finalizaron la compilación correctamente.

Directorios generados:

```text
dist/
├── ui-lib/
└── demo-app/
```

## 5. Uso de herramientas de inteligencia artificial

Se utilizó ChatGPT como herramienta de apoyo durante el desarrollo.

Su uso estuvo orientado a:

- Resolver dudas sobre Angular Signals.
- Revisar la estructura de los componentes.
- Comprender el tipado genérico de TypeScript.
- Identificar oportunidades de mejora en accesibilidad.
- Revisar configuraciones de TypeScript.
- Apoyar la documentación del proyecto.

Las sugerencias fueron revisadas y contrastadas con el comportamiento del proyecto antes de incorporarlas.

## 6. Estado del proyecto

Los proyectos `ui-lib` y `demo-app` compilan correctamente.

Quedan como actividades de cierre la revisión final de la documentación, el registro detallado del uso de IA, la preparación del video explicativo y la publicación del repositorio para su entrega.
