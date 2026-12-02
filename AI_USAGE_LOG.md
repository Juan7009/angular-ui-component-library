# Registro de uso de inteligencia artificial

## 1. Herramientas utilizadas

- **ChatGPT:** apoyo en configuración, implementación, revisión y documentación.
- **Codex:** apoyo en análisis del código y detección de errores durante la integración con la API.

Las herramientas se utilizaron como asistentes de desarrollo. Las sugerencias fueron revisadas y verificadas antes de incorporarse al proyecto.

## 2. Registro de interacciones

### Interacción 1 — Configuración del workspace

**Herramienta:** ChatGPT.

**Prompt utilizado:**

Solicitar orientación para crear un workspace Angular que contenga una librería de componentes y una aplicación demo independiente.

**Qué se aceptó y por qué:**

- Separación entre `ui-lib` y `demo-app`.
- Generación de la librería Angular.
- Configuración de la aplicación demo para consumir la librería.

**Qué se modificó:**

Se adaptaron los comandos y las rutas a la estructura generada por Angular CLI.

### Interacción 2 — Desarrollo de componentes

**Herramienta:** ChatGPT.

**Prompt utilizado:**

Solicitar orientación para implementar Button, Card, Select y Table utilizando Angular Signals, standalone components y OnPush.

**Qué se aceptó y por qué:**

- Uso de `input()` y `output()`.
- Uso de `model()` en Select.
- Proyección de contenido con `ng-content`.
- Uso de genéricos en Table.
- Separación de TypeScript, HTML y CSS.

**Qué se modificó:**

Se adaptaron las implementaciones al diseño y a los requisitos específicos de la prueba.

### Interacción 3 — Detección de error en las rutas de Rick and Morty API

**Herramienta:** Codex.

**Problema encontrado:**

Durante la integración con Rick and Morty API, las peticiones HTTP no funcionaban correctamente porque las rutas se estaban construyendo utilizando los nombres de los recursos en plural:

- `/characters`
- `/episodes`
- `/locations`

La API utiliza los siguientes endpoints en singular:

- `/character`
- `/episode`
- `/location`

**Prompt utilizado:**

Se solicitó a Codex analizar el código de las peticiones y ayudar a encontrar el error que impedía consultar correctamente los recursos de la API.

**Qué se aceptó y por qué:**

Se aceptó la identificación del problema en la construcción de las URL y se corrigieron las rutas para utilizar los endpoints correspondientes.

**Resultado:**

Las peticiones quedaron apuntando a los endpoints correctos y se pudo continuar con la integración de personajes, episodios y ubicaciones.

### Interacción 4 — Integración y gestión de datos

**Herramienta:** ChatGPT.

**Prompt utilizado:**

Solicitar ayuda para implementar el explorador de personajes, episodios y ubicaciones utilizando Rick and Morty API.

**Qué se aceptó y por qué:**

- Interfaces para Character, Episode y Location.
- Servicio para centralizar las peticiones HTTP.
- Gestión del estado mediante Signals.
- Filtros y estados de carga y error.

**Qué se modificó:**

Se adaptaron las columnas, los filtros y el comportamiento de la aplicación a los requisitos de la prueba.

### Interacción 5 — Revisión de funcionalidad y tipado

**Herramienta:** ChatGPT.

**Prompt utilizado:**

Solicitar revisión del código, verificar el uso de `any`, comprobar la configuración `strict` y validar la compilación.

**Qué se aceptó y por qué:**

- Configuración de `strict: true`.
- Verificación de la herencia de configuración en ambos proyectos.
- Comprobación de las exportaciones de `public-api.ts`.
- Compilación independiente de la librería y la aplicación.

**Resultado:**

Ambos proyectos finalizaron sus compilaciones correctamente.

### Interacción 6 — Documentación

**Herramienta:** ChatGPT.

**Prompt utilizado:**

Solicitar apoyo para elaborar el README, la bitácora de desarrollo y el registro de uso de inteligencia artificial.

**Qué se aceptó y por qué:**

- Organización de la documentación por secciones.
- Descripción de la arquitectura.
- Documentación de inputs, outputs y modelos.
- Registro de decisiones técnicas y retos encontrados.

**Qué se modificó:**

La documentación se adaptó a las funcionalidades realmente implementadas.

## 3. Criterio de utilización

La inteligencia artificial se utilizó como herramienta de apoyo durante el desarrollo.

Las sugerencias se revisaron teniendo en cuenta:

- Compatibilidad con Angular.
- Cumplimiento de los requisitos de la prueba.
- Correcto funcionamiento de los componentes.
- Tipado estricto y buenas prácticas.
- Coherencia con la arquitectura del proyecto.

## 4. Conclusión

ChatGPT y Codex fueron utilizados como herramientas complementarias.

ChatGPT permitió recibir orientación sobre la arquitectura, los componentes, la configuración y la documentación.

Codex ayudó a identificar un error en las rutas de la API de Rick and Morty, relacionado con el uso de nombres de recursos en plural en lugar de los endpoints en singular.

El desarrollador revisó las soluciones y verificó el funcionamiento del proyecto antes de considerarlas terminadas.
