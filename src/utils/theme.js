export const THEME_STORAGE_KEY = "theme";

const VALID_THEMES = new Set(["light", "dark"]);

/**
 * Resuelve el tema inicial desde localStorage o la preferencia del sistema.
 * @returns {"light" | "dark"} Tema inicial activo.
 */
export function getInitialTheme() {
  try {
    const savedTheme = window.localStorage.getItem(THEME_STORAGE_KEY);
    if (VALID_THEMES.has(savedTheme)) {
      return savedTheme;
    }
  } catch {
    // Ignorar errores de acceso a localStorage en entornos restringidos.
  }

  if (
    typeof window !== "undefined" &&
    typeof window.matchMedia === "function" &&
    window.matchMedia("(prefers-color-scheme: dark)").matches
  ) {
    return "dark";
  }

  return "light";
}

/**
 * Aplica el tema al documento raíz y lo guarda en localStorage.
 * @param {"light" | "dark"} theme - Tema a aplicar.
 */
export function applyTheme(theme) {
  const nextTheme = VALID_THEMES.has(theme) ? theme : "light";

  if (typeof document !== "undefined") {
    document.documentElement.setAttribute("data-theme", nextTheme);
    document.documentElement.style.colorScheme = nextTheme;
  }

  try {
    window.localStorage.setItem(THEME_STORAGE_KEY, nextTheme);
  } catch {
    // Ignorar errores de escritura en localStorage en entornos restringidos.
  }
}

/**
 * Alterna entre modo claro y oscuro.
 * @param {"light" | "dark"} currentTheme - Tema actual.
 * @returns {"light" | "dark"} Siguiente tema.
 */
export function toggleTheme(currentTheme) {
  return currentTheme === "dark" ? "light" : "dark";
}
