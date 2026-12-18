# theme-toggle Specification

## Purpose

Especificación del selector interactivo para alternar entre modo claro (`light`) y modo oscuro (`dark`), incluyendo persistencia en `localStorage` y detección inicial de la preferencia del sistema.

## Requirements

### Requirement: Theme toggle button is rendered and switches theme

The application SHALL render an accessible toggle button in the main interface that allows the user to switch between light (`light`) and dark (`dark`) themes.

#### Scenario: User switches from light mode to dark mode

- **WHEN** the active theme is `light` and the user clicks the theme toggle button
- **THEN** the active theme changes to `dark`, `document.documentElement` receives `data-theme="dark"`, `localStorage` stores `"dark"` under `"theme"`, and the button updates its label and `aria-pressed` state

#### Scenario: User switches from dark mode to light mode

- **WHEN** the active theme is `dark` and the user clicks the theme toggle button
- **THEN** the active theme changes to `light`, `document.documentElement` receives `data-theme="light"`, `localStorage` stores `"light"` under `"theme"`, and the button updates its label and `aria-pressed` state

### Requirement: Initial theme resolves from persistence or system preference

The system SHALL determine the initial theme from `localStorage` when a valid saved preference (`"light"` or `"dark"`) exists, or fall back to the system color scheme preference (`prefers-color-scheme: dark`) and default to `"light"`.

#### Scenario: Saved preference exists in localStorage

- **WHEN** `localStorage` contains `"dark"` (or `"light"`) under key `"theme"` on startup
- **THEN** the application initializes with that saved theme regardless of `prefers-color-scheme` and applies it to `document.documentElement`

#### Scenario: No saved preference and system prefers dark mode

- **WHEN** `localStorage` has no valid `"theme"` value and `prefers-color-scheme: dark` matches
- **THEN** the application initializes in `"dark"` mode and applies `data-theme="dark"` to `document.documentElement`

#### Scenario: No saved preference and system does not prefer dark mode

- **WHEN** `localStorage` has no valid `"theme"` value and `prefers-color-scheme: dark` does not match or is unavailable
- **THEN** the application initializes in `"light"` mode and applies `data-theme="light"` to `document.documentElement`
