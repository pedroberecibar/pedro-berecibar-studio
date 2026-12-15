/**
 * Arma el link de WhatsApp (wa.me) a partir de un número y un mensaje.
 * Normaliza el número a solo dígitos y codifica el texto.
 * Si el número no tiene dígitos, devuelve "" (el dato todavía no está definido).
 */
export function linkWhatsApp(numero: string, mensaje: string): string {
  const digitos = numero.replace(/\D/g, "");
  if (digitos === "") return "";
  const base = `https://wa.me/${digitos}`;
  return mensaje === "" ? base : `${base}?text=${encodeURIComponent(mensaje)}`;
}
