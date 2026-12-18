// @vitest-environment jsdom
import { describe, it, expect } from "vitest";
import { Section } from "./section.js";

describe("Section", () => {
  it("crea una sección con su título", () => {
    const section = Section("Hola");
    expect(section.tagName).toBe("SECTION");
    expect(section.querySelector("h2").textContent).toBe("Hola");
  });

  it("no crea ningún párrafo si no se pasa descripción", () => {
    const section = Section("Hola");
    expect(section.querySelector("p")).toBeNull();
  });
});
