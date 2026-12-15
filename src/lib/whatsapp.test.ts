import { describe, expect, it } from "vitest";
import { linkWhatsApp } from "./whatsapp";

describe("linkWhatsApp", () => {
  it("normaliza el número y codifica el mensaje", () => {
    expect(linkWhatsApp("+54 351 123-4567", "Hola qué tal")).toBe(
      "https://wa.me/543511234567?text=Hola%20qu%C3%A9%20tal",
    );
  });

  it("devuelve cadena vacía si el número está vacío", () => {
    expect(linkWhatsApp("", "Hola")).toBe("");
  });

  it("devuelve cadena vacía si el número no tiene dígitos", () => {
    expect(linkWhatsApp("  +-() ", "Hola")).toBe("");
  });

  it("omite el texto si el mensaje está vacío", () => {
    expect(linkWhatsApp("+54 351 123-4567", "")).toBe("https://wa.me/543511234567");
  });
});
