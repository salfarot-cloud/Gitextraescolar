## Context

La aplicación web actual (`src/App.jsx`, `src/index.css`, `src/App.css`) utiliza variables CSS en `:root` para definir la paleta clara y una regla `@media (prefers-color-scheme: dark)` para la paleta oscura. No existe ningún control en la interfaz para cambiar el tema manualmente ni persistencia de la preferencia del usuario. El proyecto utiliza React 19, Vite, ESLint, Prettier y Vitest con entorno `jsdom` (sin librerías de testing externas como Testing Library).

## Goals / Non-Goals

**Goals:**

- Permitir al usuario alternar manualmente entre modo claro (`light`) y modo oscuro (`dark`) desde un botón en `App`.
- Aplicar el tema seleccionado mediante el atributo `data-theme` en `document.documentElement` y reglas CSS basadas en `:root[data-theme="light"]` y `:root[data-theme="dark"]`.
- Persistir la selección en `localStorage` bajo la clave `"theme"` y respetar `prefers-color-scheme` cuando no exista una preferencia guardada.
- Cubrir todos los escenarios especificados con tests en Vitest (`jsdom`).

**Non-Goals:**

- Añadir un tercer estado `"system"` o selector desplegable multiopción.
- Instalar nuevas dependencias de UI o de testing para implementar o probar esta funcionalidad.

## Decisions

- **Atributo `data-theme` en `<html>` (`document.documentElement`)**: Se prefiere usar `:root[data-theme="dark"]` y `:root[data-theme="light"]` frente a clases en `body` porque las variables CSS del proyecto ya viven en `:root` y permite mantener compatibilidad con `@media (prefers-color-scheme: dark)` mediante `:root:not([data-theme="light"])`.
- **Módulo auxiliar dedicado (`src/utils/theme.js`)**: Separar `getInitialTheme`, `applyTheme` y `toggleTheme` de `src/App.jsx` facilita probar la lógica de inicialización, persistencia y cambio de forma directa y determinista, manteniendo `App.jsx` simple.
- **Tests con `react-dom/client` y `act` en Vitest (`jsdom`)**: Permite probar tanto la lógica pura como el renderizado real y el clic del botón en `<App />` usando únicamente las dependencias ya instaladas en el proyecto.

## Risks / Trade-offs

- [Falta de soporte de `window.matchMedia` en entornos de test como `jsdom`] → Comprobar de forma segura la existencia de `window.matchMedia` en `getInitialTheme()` y usar `"light"` como valor por defecto si no está disponible.
- [Conflicto entre `prefers-color-scheme: dark` del sistema y selección manual `"light"`] → Limitar la media query CSS a `:root:not([data-theme="light"])` para que la elección manual clara tenga prioridad.
