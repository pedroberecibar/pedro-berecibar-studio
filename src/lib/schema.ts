// Datos estructurados (JSON-LD) de Pobit. Módulo puro: funciones que devuelven objetos.
// No importa componentes ni DOM. Los datos de marca y de oferta llegan por parámetro.

export type NodoJsonLd = Record<string, unknown>;

/** Los campos de `src/data/site.ts` que usa el JSON-LD. */
export interface DatosSitio {
  nombre: string;
  autor: string;
  email: string;
  whatsapp: string;
  linkedin: string;
  github: string;
}

/** Los campos de `src/lib/esquemas.ts` que usa el JSON-LD de un servicio. */
export interface DatosServicio {
  nombre: string;
  titulo: string;
  resumen: string;
  precio: "publicado" | "tras-diagnostico";
}

export interface Monto {
  moneda: string;
  monto: number;
}

export const CONTEXTO = "https://schema.org";
export const TITULO_PERSONA = "Desarrollador de software";
export const SERVICIO_CON_PRECIO = "consultas-por-whatsapp";

const sinBarraFinal = (base: string) => base.replace(/\/+$/, "");

/** Id estable del negocio: lo referencian el sitio, la persona y cada servicio. */
export const idNegocio = (base: string) => `${sinBarraFinal(base)}/#negocio`;
export const idPersona = (base: string) => `${sinBarraFinal(base)}/#pedro`;
export const idSitio = (base: string) => `${sinBarraFinal(base)}/#sitio`;

/** Url absoluta de una ruta del sitio. Las subpáginas llevan barra final, igual que el sitemap. */
export function urlDe(base: string, ruta: string): string {
  const limpia = ruta.replace(/[?#].*$/, "");
  const conBarra = limpia.endsWith("/") ? limpia : `${limpia}/`;
  return `${sinBarraFinal(base)}${conBarra.startsWith("/") ? conBarra : `/${conBarra}`}`;
}

/** Convierte "USD 400" en { moneda: "USD", monto: 400 }. Devuelve null si no se puede leer. */
export function leerMonto(texto: string): Monto | null {
  const m = /^\s*([A-Z]{3})\s+(\d+(?:[.,]\d+)?)\s*$/.exec(texto);
  if (!m) return null;
  return { moneda: m[1], monto: Number(m[2].replace(",", ".")) };
}

export const zonaDeServicio = (): NodoJsonLd => ({
  "@type": "City",
  name: "Córdoba",
  containedInPlace: { "@type": "Country", name: "Argentina" },
});

const urlsNoVacias = (...urls: string[]) => urls.map((u) => u.trim()).filter((u) => u !== "");

/** WebSite, ProfessionalService y Person. Solo lleva los datos de contacto que existan. */
export function nodosDelSitio(base: string, sitio: DatosSitio): NodoJsonLd[] {
  const raiz = urlDe(base, "/");
  const sameAs = urlsNoVacias(sitio.linkedin, sitio.github);
  const email = sitio.email.trim();
  const telefono = sitio.whatsapp.replace(/[^\d+]/g, "");

  const negocio: NodoJsonLd = {
    "@type": "ProfessionalService",
    "@id": idNegocio(base),
    name: sitio.nombre,
    url: raiz,
    areaServed: zonaDeServicio(),
    founder: { "@id": idPersona(base) },
  };
  if (email !== "") negocio.email = email;
  if (telefono !== "") negocio.telephone = telefono;
  if (sameAs.length > 0) negocio.sameAs = sameAs;

  return [
    {
      "@type": "WebSite",
      "@id": idSitio(base),
      name: sitio.nombre,
      url: raiz,
      inLanguage: "es-AR",
      publisher: { "@id": idNegocio(base) },
    },
    negocio,
    {
      "@type": "Person",
      "@id": idPersona(base),
      name: sitio.autor,
      jobTitle: TITULO_PERSONA,
      url: raiz,
    },
  ];
}

export interface Miga {
  nombre: string;
  ruta: string;
}

export function migas(base: string, items: Miga[]): NodoJsonLd {
  return {
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.nombre,
      item: urlDe(base, item.ruta),
    })),
  };
}

/**
 * Service y BreadcrumbList de una subpágina de servicio.
 * La Offer solo existe en el servicio con precio publicado: los demás se cotizan después del diagnóstico.
 */
export function nodosDeServicio(
  base: string,
  slug: string,
  servicio: DatosServicio,
  precioPublicado: string,
): NodoJsonLd[] {
  const url = urlDe(base, `/servicios/${slug}`);
  const nodo: NodoJsonLd = {
    "@type": "Service",
    "@id": `${url}#servicio`,
    name: servicio.nombre,
    serviceType: servicio.nombre,
    description: servicio.resumen,
    url,
    provider: { "@id": idNegocio(base) },
    areaServed: zonaDeServicio(),
  };

  const monto = servicio.precio === "publicado" && slug === SERVICIO_CON_PRECIO ? leerMonto(precioPublicado) : null;
  if (monto) {
    nodo.offers = {
      "@type": "Offer",
      url,
      priceSpecification: {
        "@type": "PriceSpecification",
        minPrice: monto.monto,
        priceCurrency: monto.moneda,
      },
    };
  }

  return [
    nodo,
    migas(base, [
      { nombre: "Inicio", ruta: "/" },
      { nombre: "Servicios", ruta: "/servicios" },
      { nombre: servicio.titulo, ruta: `/servicios/${slug}` },
    ]),
  ];
}

/** Arma el documento con un solo @graph. */
export function grafo(nodos: NodoJsonLd[]): NodoJsonLd {
  return { "@context": CONTEXTO, "@graph": nodos };
}

/** Serializa para un <script type="application/ld+json">: escapa "<" para que nada cierre el script. */
export function serializarJsonLd(documento: NodoJsonLd): string {
  return JSON.stringify(documento)
    .replace(/</g, "\\u003c")
    .replace(/\u2028/g, "\\u2028")
    .replace(/\u2029/g, "\\u2029");
}
