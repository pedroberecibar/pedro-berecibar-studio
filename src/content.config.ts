// Contrato: esquemas de las content collections. Solo se cambia con permiso del PM.
// Los esquemas viven en src/lib/esquemas.ts para poder validarlos en los tests de contenido.
import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { esquemaCaso, esquemaServicio } from "./lib/esquemas";

const casos = defineCollection({
  loader: glob({ pattern: "**/*.{md,mdx}", base: "./src/content/casos" }),
  schema: esquemaCaso,
});

const servicios = defineCollection({
  loader: glob({ pattern: "**/*.{md,mdx}", base: "./src/content/servicios" }),
  schema: esquemaServicio,
});

export const collections = { casos, servicios };
