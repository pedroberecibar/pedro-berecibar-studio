import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { parse } from "yaml";
import { esquemaServicio } from "./esquemas";

const carpeta = join(process.cwd(), "src/content/servicios");
const archivos = readdirSync(carpeta).filter((a) => a.endsWith(".md"));

function frontmatter(texto: string): unknown {
  const m = /^---\r?\n([\s\S]*?)\r?\n---/.exec(texto);
  if (!m) throw new Error("sin frontmatter");
  return parse(m[1]);
}

describe("contenido de servicios", () => {
  it("hay tres servicios", () => {
    expect(archivos.sort()).toEqual([
      "automatizacion-y-tableros.md",
      "consultas-por-whatsapp.md",
      "sistemas-a-medida.md",
    ]);
  });

  it.each(archivos)("%s cumple el esquema", (archivo) => {
    const datos = frontmatter(readFileSync(join(carpeta, archivo), "utf-8"));
    const r = esquemaServicio.safeParse(datos);
    expect(r.success ? "" : JSON.stringify(r.error.issues)).toBe("");
  });

  it("solo el piloto de WhatsApp publica precio", () => {
    const precios = archivos.map((a) => {
      const d = esquemaServicio.parse(frontmatter(readFileSync(join(carpeta, a), "utf-8")));
      return [a, d.precio];
    });
    expect(Object.fromEntries(precios)).toEqual({
      "automatizacion-y-tableros.md": "tras-diagnostico",
      "consultas-por-whatsapp.md": "publicado",
      "sistemas-a-medida.md": "tras-diagnostico",
    });
  });

  it.each(archivos)("%s falla sin el nombre completo", (archivo) => {
    const datos = frontmatter(readFileSync(join(carpeta, archivo), "utf-8")) as Record<string, unknown>;
    const sinNombre = { ...datos };
    delete sinNombre.nombre;
    const r = esquemaServicio.safeParse(sinNombre);
    expect(r.success ? [] : r.error.issues.map((i) => i.path.join("."))).toEqual(["nombre"]);
  });

  it.each(archivos)("%s no publica datos pendientes", (archivo) => {
    expect(readFileSync(join(carpeta, archivo), "utf-8")).not.toContain("[FALTA");
  });

  it("los órdenes no se repiten", () => {
    const ordenes = archivos.map((a) => esquemaServicio.parse(frontmatter(readFileSync(join(carpeta, a), "utf-8"))).orden);
    expect(new Set(ordenes).size).toBe(ordenes.length);
  });
});

describe("esquema de servicio", () => {
  const minimo = {
    nombre: "x", titulo: "x", problema: "x", entregables: ["x"], orden: 1, resultado: "x", resumen: "x",
    paraQuien: "x", comoSeMide: "x", antes: "x", despues: "x", plazo: "x",
    precio: "tras-diagnostico", firma: "planilla", tituloSeo: "x", descripcion: "x",
  };
  it("acepta el mínimo y completa los opcionales", () => {
    const d = esquemaServicio.parse(minimo);
    expect(d.noIncluye).toEqual([]);
    expect(d.preguntas).toEqual([]);
  });
  it("rechaza un nombre vacío", () => {
    expect(esquemaServicio.safeParse({ ...minimo, nombre: "" }).success).toBe(false);
  });
  it("rechaza un título SEO de más de 60 caracteres", () => {
    expect(esquemaServicio.safeParse({ ...minimo, tituloSeo: "a".repeat(61) }).success).toBe(false);
  });
  it("rechaza una firma desconocida", () => {
    expect(esquemaServicio.safeParse({ ...minimo, firma: "tablero" }).success).toBe(false);
  });
});
