import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { parse } from "yaml";
import { describe, expect, it } from "vitest";
import { esquemaServicio } from "./esquemas";
import {
  grafo,
  leerMonto,
  nodosDeServicio,
  nodosDelSitio,
  serializarJsonLd,
  urlDe,
  type DatosSitio,
  type NodoJsonLd,
} from "./schema";

const BASE = "https://pobit.com.ar";
const vacio: DatosSitio = { nombre: "Pobit", autor: "Pedro Oscar Berecibar", email: "", whatsapp: "", linkedin: "", github: "" };
const tipo = (nodos: NodoJsonLd[], t: string) => nodos.find((n) => n["@type"] === t);

describe("urlDe", () => {
  it("arma la url absoluta con barra final, igual que el sitemap", () => {
    expect(urlDe(BASE, "/")).toBe("https://pobit.com.ar/");
    expect(urlDe(BASE, "/servicios")).toBe("https://pobit.com.ar/servicios/");
    expect(urlDe(BASE + "/", "/servicios/x/")).toBe("https://pobit.com.ar/servicios/x/");
    expect(urlDe(BASE, "/servicios/?a=1#b")).toBe("https://pobit.com.ar/servicios/");
  });
});

describe("leerMonto", () => {
  it("lee el monto y la moneda", () => {
    expect(leerMonto("USD 400")).toEqual({ moneda: "USD", monto: 400 });
    expect(leerMonto("USD 80,50")).toEqual({ moneda: "USD", monto: 80.5 });
  });
  it("devuelve null si no es un monto", () => {
    expect(leerMonto("Se cotiza después del diagnóstico")).toBeNull();
  });
});

describe("nodosDelSitio", () => {
  it("trae WebSite, ProfessionalService y Person enlazados por @id", () => {
    const nodos = nodosDelSitio(BASE, vacio);
    expect(nodos.map((n) => n["@type"])).toEqual(["WebSite", "ProfessionalService", "Person"]);
    const negocio = tipo(nodos, "ProfessionalService")!;
    const persona = tipo(nodos, "Person")!;
    expect(negocio["@id"]).toBe("https://pobit.com.ar/#negocio");
    expect(negocio.name).toBe("Pobit");
    expect(negocio.founder).toEqual({ "@id": "https://pobit.com.ar/#pedro" });
    expect(persona["@id"]).toBe("https://pobit.com.ar/#pedro");
    expect(persona.name).toBe("Pedro Oscar Berecibar");
    expect(persona.jobTitle).toBeTruthy();
    expect(negocio.areaServed).toMatchObject({ name: "Córdoba", containedInPlace: { name: "Argentina" } });
  });

  it("sin datos de contacto no hay dirección, teléfono, email ni sameAs", () => {
    const negocio = tipo(nodosDelSitio(BASE, vacio), "ProfessionalService")!;
    for (const campo of ["address", "telephone", "email", "sameAs"]) expect(negocio).not.toHaveProperty(campo);
  });

  it("no usa alumniOf ni empleador", () => {
    const texto = JSON.stringify(nodosDelSitio(BASE, vacio));
    expect(texto).not.toMatch(/alumniOf|worksFor|employee|affiliation/);
  });

  it("sameAs, email y teléfono salen solo de los datos no vacíos", () => {
    const negocio = tipo(
      nodosDelSitio(BASE, {
        ...vacio,
        linkedin: "https://www.linkedin.com/in/ejemplo",
        email: "hola@pobit.com.ar",
        whatsapp: "+54 351 123-4567",
      }),
      "ProfessionalService",
    )!;
    expect(negocio.sameAs).toEqual(["https://www.linkedin.com/in/ejemplo"]);
    expect(negocio.email).toBe("hola@pobit.com.ar");
    expect(negocio.telephone).toBe("+543511234567");
  });
});

describe("nodosDeServicio", () => {
  const conPrecio = { nombre: "Bot de WhatsApp para consultas", titulo: "Bot de WhatsApp", resumen: "Resumen A.", precio: "publicado" as const };
  const sinPrecio = { nombre: "Sistemas de gestión a medida", titulo: "Sistemas a medida", resumen: "Resumen B.", precio: "tras-diagnostico" as const };

  it("arma Service con name, serviceType, description y provider", () => {
    const servicio = tipo(nodosDeServicio(BASE, "sistemas-a-medida", sinPrecio, "USD 400"), "Service")!;
    expect(servicio.name).toBe("Sistemas de gestión a medida");
    expect(servicio.serviceType).toBe("Sistemas de gestión a medida");
    expect(servicio.description).toBe("Resumen B.");
    expect(servicio.provider).toEqual({ "@id": "https://pobit.com.ar/#negocio" });
    expect(servicio.areaServed).toBeTruthy();
  });

  it("no pone Offer en los servicios que se cotizan después del diagnóstico", () => {
    const nodos = nodosDeServicio(BASE, "sistemas-a-medida", sinPrecio, "USD 400");
    expect(JSON.stringify(nodos)).not.toContain("Offer");
    expect(tipo(nodos, "Service")).not.toHaveProperty("offers");
  });

  it("no pone Offer en otro slug aunque diga precio publicado", () => {
    const nodos = nodosDeServicio(BASE, "automatizacion-y-tableros", conPrecio, "USD 400");
    expect(JSON.stringify(nodos)).not.toContain("Offer");
  });

  it("pone Offer con el monto de la oferta solo en consultas-por-whatsapp", () => {
    const servicio = tipo(nodosDeServicio(BASE, "consultas-por-whatsapp", conPrecio, "USD 400"), "Service")!;
    expect(servicio.offers).toMatchObject({
      "@type": "Offer",
      priceSpecification: { "@type": "PriceSpecification", minPrice: 400, priceCurrency: "USD" },
    });
  });

  it("si el monto no se puede leer, no inventa un Offer", () => {
    const nodos = nodosDeServicio(BASE, "consultas-por-whatsapp", conPrecio, "a convenir");
    expect(JSON.stringify(nodos)).not.toContain("Offer");
  });

  it("arma BreadcrumbList con url absolutas y posiciones", () => {
    const migas = tipo(nodosDeServicio(BASE, "sistemas-a-medida", sinPrecio, ""), "BreadcrumbList")!;
    expect(migas.itemListElement).toEqual([
      { "@type": "ListItem", position: 1, name: "Inicio", item: "https://pobit.com.ar/" },
      { "@type": "ListItem", position: 2, name: "Servicios", item: "https://pobit.com.ar/servicios/" },
      { "@type": "ListItem", position: 3, name: "Sistemas a medida", item: "https://pobit.com.ar/servicios/sistemas-a-medida/" },
    ]);
  });

  it("no usa FAQPage ni HowTo", () => {
    const texto = JSON.stringify(nodosDeServicio(BASE, "consultas-por-whatsapp", conPrecio, "USD 400"));
    expect(texto).not.toMatch(/FAQPage|HowTo/);
  });
});

describe("serializarJsonLd", () => {
  it("escapa < para que nada cierre el script", () => {
    const salida = serializarJsonLd(grafo([{ "@type": "Service", description: "x</script><script>alert(1)</script>" }]));
    expect(salida).not.toContain("</");
    expect(salida).not.toContain("<");
    expect(JSON.parse(salida)["@graph"][0].description).toBe("x</script><script>alert(1)</script>");
  });

  it("produce un documento con @context y @graph", () => {
    expect(JSON.parse(serializarJsonLd(grafo(nodosDelSitio(BASE, vacio))))).toMatchObject({
      "@context": "https://schema.org",
    });
  });
});

describe("contenido real de servicios", () => {
  const dir = join(process.cwd(), "src/content/servicios");
  const archivos = readdirSync(dir).filter((f) => f.endsWith(".md"));

  it.each(archivos)("%s genera un Service válido, y Offer solo si publica precio", (archivo) => {
    const slug = archivo.replace(/\.md$/, "");
    const front = /^---\r?\n([\s\S]*?)\r?\n---/.exec(readFileSync(join(dir, archivo), "utf8"))![1];
    const datos = esquemaServicio.parse(parse(front));
    const nodos = nodosDeServicio(BASE, slug, datos, "USD 400");
    const servicio = tipo(nodos, "Service")!;
    expect(servicio.name).toBe(datos.nombre);
    expect(servicio.serviceType).toBe(datos.nombre);
    expect(servicio.description).toBe(datos.resumen);
    expect("offers" in servicio).toBe(slug === "consultas-por-whatsapp");
  });
});
