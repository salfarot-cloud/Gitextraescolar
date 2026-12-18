## 1. Utilidad y estilos de tema

- [x] 1.1 Crear `src/utils/theme.js` con `THEME_STORAGE_KEY`, `getInitialTheme`, `applyTheme` y `toggleTheme`
- [x] 1.2 Actualizar `src/index.css` para soportar `:root[data-theme="light"]`, `:root[data-theme="dark"]` y `@media (prefers-color-scheme: dark)` con `:root:not([data-theme="light"])`
- [x] 1.3 Añadir los estilos del botón selector `.theme-toggle` en `src/App.css`

## 2. Integración en la interfaz

- [x] 2.1 Integrar el estado del tema y el botón selector accesible (`aria-pressed` y etiqueta dinámica) en `src/App.jsx`

## 3. Tests con Vitest a partir de los escenarios

- [x] 3.1 Crear `src/utils/theme.test.js` verificando los escenarios de inicialización (`localStorage`, `prefers-color-scheme: dark`, valor por defecto `"light"`) y cambio de tema
- [x] 3.2 Crear `src/App.theme.test.jsx` verificando el renderizado del botón y el cambio entre modo claro y oscuro al hacer clic

## 4. Validación local y de especificaciones

- [x] 4.1 Ejecutar `openspec validate theme-toggle --strict` y verificar que no hay errores
- [x] 4.2 Ejecutar `npm run lint`, `npm run format:check`, `npm test` y `npm run build` en local
