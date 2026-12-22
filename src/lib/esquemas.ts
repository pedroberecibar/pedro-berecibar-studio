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
  /** Nombre completo del servicio: el h1 de la subpágina y el título de cada fila. */
  nombre: z.string().min(1),
  /** Nombre corto, para el menú, el pie, el mensaje de WhatsApp y las migas. */
  titulo: z.string(),
  /** Línea de apoyo "Para cuando…": la situación en la que sirve el servicio. Se muestra sin comillas. */
  problema: z.string(),
  /** Lo que se entrega. */
  entregables: z.array(z.string()).min(1),
  orden: z.number(),
  /** Bajada debajo del nombre: qué hace el servicio, en una oración. */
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
