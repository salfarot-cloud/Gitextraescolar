// @vitest-environment jsdom
import { act } from "react";
import { createRoot } from "react-dom/client";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import App from "./App.jsx";
import { THEME_STORAGE_KEY } from "./utils/theme.js";

globalThis.IS_REACT_ACT_ENVIRONMENT = true;

describe("App theme toggle", () => {
  let container;
  let root;

  beforeEach(() => {
    window.localStorage.clear();
    document.documentElement.removeAttribute("data-theme");
    delete window.matchMedia;
    container = document.createElement("div");
    document.body.appendChild(container);
    root = createRoot(container);
  });

  afterEach(() => {
    act(() => {
      root.unmount();
    });
    container.remove();
  });

  it("cambia de modo claro a oscuro y de oscuro a claro al pulsar el botón", () => {
    act(() => {
      root.render(<App />);
    });

    const button = container.querySelector("button.theme-toggle");
    expect(button).not.toBeNull();
    expect(document.documentElement.getAttribute("data-theme")).toBe("light");
    expect(button.textContent).toBe("Modo oscuro");
    expect(button.getAttribute("aria-pressed")).toBe("false");

    act(() => {
      button.click();
    });

    expect(document.documentElement.getAttribute("data-theme")).toBe("dark");
    expect(window.localStorage.getItem(THEME_STORAGE_KEY)).toBe("dark");
    expect(button.textContent).toBe("Modo claro");
    expect(button.getAttribute("aria-pressed")).toBe("true");

    act(() => {
      button.click();
    });

    expect(document.documentElement.getAttribute("data-theme")).toBe("light");
    expect(window.localStorage.getItem(THEME_STORAGE_KEY)).toBe("light");
    expect(button.textContent).toBe("Modo oscuro");
    expect(button.getAttribute("aria-pressed")).toBe("false");
  });
});
