import { describe, expect, it } from "vitest";
import { linkWhatsApp } from "./whatsapp";
import { mensajeConOrigen, rutaDeOrigen } from "./origen";

describe("rutaDeOrigen", () => {
  it("saca la barra final, la query y el hash", () => {
    expect(rutaDeOrigen("/servicios/sistemas-a-medida/")).toBe("/servicios/sistemas-a-medida");
    expect(rutaDeOrigen("/servicios/?a=1#contacto")).toBe("/servicios");
  });

  it("deja la raíz como /", () => {
    expect(rutaDeOrigen("/")).toBe("/");
    expect(rutaDeOrigen("")).toBe("/");
  });

  it("agrega la barra inicial si falta", () => {
    expect(rutaDeOrigen("servicios")).toBe("/servicios");
  });
});

describe("mensajeConOrigen", () => {
  it("agrega la página de origen antes del punto final", () => {
    expect(
      mensajeConOrigen("Hola Pedro, quiero agendar el diagnóstico de 20 minutos.", "/servicios/sistemas-a-medida/"),
    ).toBe("Hola Pedro, quiero agendar el diagnóstico de 20 minutos (desde /servicios/sistemas-a-medida).");
  });

  it("agrega el origen al final si el mensaje no termina en punto", () => {
    expect(mensajeConOrigen("Hola Pedro", "/servicios")).toBe("Hola Pedro (desde /servicios)");
  });

  it("nombra la home en vez de mostrar una barra suelta", () => {
    expect(mensajeConOrigen("Hola Pedro.", "/")).toBe("Hola Pedro (desde la home).");
  });

  it("no inventa un mensaje si viene vacío", () => {
    expect(mensajeConOrigen("", "/servicios")).toBe("");
  });

  it("queda codificado en el link de WhatsApp", () => {
    const link = linkWhatsApp("+54 351 123-4567", mensajeConOrigen("Hola Pedro.", "/servicios/sistemas-a-medida/"));
    expect(decodeURIComponent(link.split("?text=")[1])).toBe("Hola Pedro (desde /servicios/sistemas-a-medida).");
  });

  it("con el número vacío el link sigue vacío", () => {
    expect(linkWhatsApp("", mensajeConOrigen("Hola Pedro.", "/"))).toBe("");
  });
});
