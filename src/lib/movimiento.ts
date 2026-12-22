// Cálculos puros del sistema de movimiento. Sin DOM ni estado de UI: el script que los usa vive en
// src/components/Movimiento.astro.

/** Salida exponencial: arranca rápido y se asienta. Misma familia que --ease-salida. */
export function salidaExponencial(t: number): number {
  const x = Math.min(1, Math.max(0, t));
  return x === 1 ? 1 : 1 - Math.pow(2, -10 * x);
}

/**
 * Retraso escalonado en milisegundos para el hijo `indice` de una lista.
 * El total nunca pasa de `tope`: una lista larga no hace esperar a quien mira.
 */
export function retrasoEscalonado(indice: number, paso = 70, tope = 420): number {
  if (!Number.isFinite(indice) || indice <= 0) return 0;
  return Math.min(Math.round(indice * paso), tope);
}

/**
 * Id del servicio cuya firma se transforma al cambiar de página, o null si no se transforma ninguna.
 * Se transforma la del destino; al volver (atrás del navegador o al índice de servicios), la de la página que se deja.
 */
export function firmaDelCruce(desde: string, hacia: string, volviendo: boolean): string | null {
  const deServicio = (ruta: string) => /^\/servicios\/([^/]+)\/?$/.exec(ruta)?.[1] ?? null;
  const alIndice = /^\/servicios\/?$/.test(hacia);
  return deServicio(hacia) ?? (volviendo || alIndice ? deServicio(desde) : null);
}

export interface NumeroEnTexto {
  antes: string;
  valor: number;
  despues: string;
}

/**
 * Separa el primer número entero de un texto, por ejemplo "USD 400" o "USD 1.200 por mes".
 * El punto se toma como separador de miles (es-AR). Si no hay un entero devuelve null.
 */
export function numeroEnTexto(texto: string): NumeroEnTexto | null {
  const m = /^(\D*?)(\d{1,3}(?:\.\d{3})+|\d+)(?!\d)([\s\S]*)$/.exec(texto);
  if (!m) return null;
  const valor = Number(m[2].replaceAll(".", ""));
  if (!Number.isFinite(valor)) return null;
  return { antes: m[1], valor, despues: m[3] };
}

/** Entero con puntos como separador de miles, como se escribe en es-AR. */
export function formatearEntero(valor: number): string {
  return Math.round(valor)
    .toString()
    .replace(/\B(?=(\d{3})+(?!\d))/g, ".");
}

/** Salida cúbica: frena más de a poco que la exponencial, así el conteo no es un salto seguido de un arrastre. */
export function salidaCubica(t: number): number {
  const x = Math.min(1, Math.max(0, t));
  return 1 - Math.pow(1 - x, 3);
}

/** Valor del conteo a un progreso de 0 a 1: sube con salida cúbica y termina justo en `final`. */
export function valorDeConteo(final: number, progreso: number): number {
  return Math.round(final * salidaCubica(progreso));
}
