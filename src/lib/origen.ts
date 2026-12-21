// Origen del diagnóstico: agrega al mensaje de WhatsApp la página desde la que llegó la consulta,
// para saber qué página trae cada pedido. Sin analítica ni cookies: viaja en el texto que escribe la persona.

/** Deja la ruta lista para mostrar: sin query, sin hash y sin barra final. La raíz queda como "/". */
export function rutaDeOrigen(ruta: string): string {
  const limpia = ruta.replace(/[?#].*$/, "").trim();
  if (limpia === "" || limpia === "/") return "/";
  const conBarraInicial = limpia.startsWith("/") ? limpia : `/${limpia}`;
  return conBarraInicial.replace(/\/+$/, "");
}

/**
 * Agrega "(desde <ruta>)" al mensaje. Si el mensaje termina en punto, el origen va antes del punto.
 * Ejemplo: "Hola Pedro, quiero agendar el diagnóstico." + "/servicios/sistemas-a-medida/"
 * → "Hola Pedro, quiero agendar el diagnóstico (desde /servicios/sistemas-a-medida)."
 */
export function mensajeConOrigen(mensaje: string, ruta: string): string {
  const base = mensaje.trim();
  if (base === "") return "";
  const rutaLimpia = rutaDeOrigen(ruta);
  const donde = rutaLimpia === "/" ? "la home" : rutaLimpia;
  const origen = `(desde ${donde})`;
  return base.endsWith(".") ? `${base.slice(0, -1)} ${origen}.` : `${base} ${origen}`;
}
