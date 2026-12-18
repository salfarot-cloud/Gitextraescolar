// @vitest-environment jsdom
import { beforeEach, describe, expect, it, vi } from "vitest";
import {
  THEME_STORAGE_KEY,
  applyTheme,
  getInitialTheme,
  toggleTheme,
} from "./theme.js";

function mockMatchMedia(matches) {
  window.matchMedia = vi.fn().mockImplementation((query) => ({
    matches: query === "(prefers-color-scheme: dark)" ? matches : false,
    media: query,
    onchange: null,
    addListener: vi.fn(),
    removeListener: vi.fn(),
    addEventListener: vi.fn(),
    removeEventListener: vi.fn(),
    dispatchEvent: vi.fn(),
  }));
}

describe("theme utilities", () => {
  beforeEach(() => {
    window.localStorage.clear();
    document.documentElement.removeAttribute("data-theme");
    delete window.matchMedia;
  });

  it("usa la preferencia guardada en localStorage aunque el sistema prefiera otro tema", () => {
    window.localStorage.setItem(THEME_STORAGE_KEY, "light");
    mockMatchMedia(true);

    expect(getInitialTheme()).toBe("light");
  });

  it("inicializa en modo oscuro si no hay preferencia guardada y el sistema prefiere oscuro", () => {
    mockMatchMedia(true);

    expect(getInitialTheme()).toBe("dark");
  });

  it("inicializa en modo claro si no hay preferencia guardada ni preferencia oscura del sistema", () => {
    mockMatchMedia(false);

    expect(getInitialTheme()).toBe("light");
  });

  it("aplica data-theme y persiste el tema en localStorage", () => {
    applyTheme("dark");

    expect(document.documentElement.getAttribute("data-theme")).toBe("dark");
    expect(window.localStorage.getItem(THEME_STORAGE_KEY)).toBe("dark");
  });

  it("alterna entre modo claro y oscuro", () => {
    expect(toggleTheme("light")).toBe("dark");
    expect(toggleTheme("dark")).toBe("light");
  });
});
