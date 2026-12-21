// Esquemas de las content collections. Los usa src/content.config.ts (contrato) y los tests de contenido.
import { z } from "astro/zod";

export const esquemaCaso = z.object({
  titulo: z.string(),
  resumen: z.string(),
  cliente: z.string().optional().default("anonimizado"),
  stack: z.array(z.string()),
  resultado: z.string(),
  repo: z.url().optional(),
  destacado: z.boolean(),
  orden: z.number(),
});

/** Firma visual de cada servicio: el dibujo de ejemplo que lo representa. */
export const firmas = ["celular", "planilla", "pantalla"] as const;

export const esquemaServicio = z.object({
  /** Nombre corto del servicio, para el menú, las filas y los títulos. */
  titulo: z.string(),
  /** El problema en palabras del dueño. Es el titular de la fila en la home. */
  problema: z.string(),
  /** Lo que se entrega. */
  entregables: z.array(z.string()).min(1),
  orden: z.number(),
  /** Qué cambia para el cliente, en una oración. Es el titular de la subpágina. */
  resultado: z.string(),
  /** Cápsula de 40 a 60 palabras: qué es, para quién, dónde y cómo se mide. */
  resumen: z.string(),
  /** Para quién es y para quién no. */
  paraQuien: z.string(),
  noIncluye: z.array(z.string()).default([]),
  /** Cómo se acuerda y se mide el resultado, con un criterio de ejemplo. */
  comoSeMide: z.string(),
  /** Cómo es el día a día antes y después. */
  antes: z.string(),
  despues: z.string(),
  plazo: z.string(),
  /** "publicado": el monto sale de src/data/oferta.ts. "tras-diagnostico": se cotiza después del diagnóstico. */
  precio: z.enum(["publicado", "tras-diagnostico"]),
  firma: z.enum(firmas),
  preguntas: z.array(z.object({ pregunta: z.string(), respuesta: z.string() })).default([]),
  /** Títulos SEO: hasta 60 y 160 caracteres. */
  tituloSeo: z.string().max(60),
  descripcion: z.string().max(160),
});

export type Servicio = z.infer<typeof esquemaServicio>;
