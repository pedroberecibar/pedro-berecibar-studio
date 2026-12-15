// Contrato: esquemas de las content collections. Solo se cambia con permiso del PM.
import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

const casos = defineCollection({
  loader: glob({ pattern: "**/*.{md,mdx}", base: "./src/content/casos" }),
  schema: z.object({
    titulo: z.string(),
    resumen: z.string(),
    cliente: z.string().optional().default("anonimizado"),
    stack: z.array(z.string()),
    resultado: z.string(),
    repo: z.url().optional(),
    destacado: z.boolean(),
    orden: z.number(),
  }),
});

const servicios = defineCollection({
  loader: glob({ pattern: "**/*.{md,mdx}", base: "./src/content/servicios" }),
  schema: z.object({
    titulo: z.string(),
    problema: z.string(),
    entregables: z.array(z.string()),
    orden: z.number(),
  }),
});

export const collections = { casos, servicios };
