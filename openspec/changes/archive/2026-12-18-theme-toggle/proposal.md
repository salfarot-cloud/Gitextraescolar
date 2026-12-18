## Why

Actualmente la aplicación solo adapta su paleta de colores de forma automática mediante la media query del sistema (`prefers-color-scheme: dark`), sin permitir al usuario elegir manualmente entre modo claro y modo oscuro desde la interfaz. Añadir un selector de tema mejora la accesibilidad y la experiencia de usuario al ofrecer control explícito sobre la apariencia de la web.

## What Changes

- Añadir un botón visible y accesible en la interfaz principal para alternar entre modo claro (`light`) y modo oscuro (`dark`).
- Aplicar el tema seleccionado mediante un atributo `data-theme` en el elemento raíz (`document.documentElement`) y actualizar las variables CSS correspondientes.
- Guardar la preferencia del usuario en `localStorage` para mantener el tema elegido entre recargas de página, usando como respaldo la preferencia del sistema (`prefers-color-scheme`) si no hay valor guardado.
- Incorporar tests unitarios y de componente con Vitest para verificar cada escenario especificado.

## Capabilities

### New Capabilities

- `theme-toggle`: Selector interactivo para cambiar entre modo claro y modo oscuro, con sincronización del DOM (`data-theme`), persistencia en `localStorage` y detección inicial del tema del sistema.

### Modified Capabilities

<!-- Sin cambios en capacidades existentes -->

## Impact

- `src/App.jsx` y `src/App.css`: incorporación del botón selector de tema y su estilo.
- `src/index.css`: soporte de variables CSS para los estados explícitos `[data-theme="light"]` y `[data-theme="dark"]` además de `@media (prefers-color-scheme: dark)`.
- Nuevo módulo/componente auxiliar de gestión de tema (por ejemplo `src/components/themeToggle.js` o similar) y sus tests en Vitest (`*.test.js` / `*.test.jsx`).
