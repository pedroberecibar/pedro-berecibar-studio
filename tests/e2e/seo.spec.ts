import { expect, test, type Page } from "@playwright/test";

const rutas = [
  "/",
  "/servicios/",
  "/servicios/consultas-por-whatsapp/",
  "/servicios/automatizacion-y-tableros/",
  "/servicios/sistemas-a-medida/",
];

type Nodo = Record<string, unknown> & { "@type": string; "@id"?: string };

async function leerJsonLd(page: Page): Promise<{ "@context": string; "@graph": Nodo[] }> {
  const bloques = await page.locator('script[type="application/ld+json"]').allTextContents();
  expect(bloques).toHaveLength(1);
  return JSON.parse(bloques[0]);
}

const tipos = (grafo: Nodo[]) => grafo.map((n) => n["@type"]);

test.describe("JSON-LD", () => {
  test("la home trae WebSite, ProfessionalService y Person enlazados", async ({ page }) => {
    await page.goto("/");
    const doc = await leerJsonLd(page);
    expect(doc["@context"]).toBe("https://schema.org");
    expect(tipos(doc["@graph"])).toEqual(["WebSite", "ProfessionalService", "Person"]);

    const negocio = doc["@graph"].find((n) => n["@type"] === "ProfessionalService")!;
    expect(negocio["@id"]).toBe("https://pobit.com.ar/#negocio");
    expect(negocio.founder).toEqual({ "@id": "https://pobit.com.ar/#pedro" });
    expect(doc["@graph"].find((n) => n["@type"] === "Person")?.["@id"]).toBe("https://pobit.com.ar/#pedro");
    expect(JSON.stringify(doc)).not.toMatch(/FAQPage|HowTo|alumniOf/);
  });

  test("la subpágina con precio trae Service con Offer y BreadcrumbList", async ({ page }) => {
    await page.goto("/servicios/consultas-por-whatsapp/");
    const { "@graph": grafo } = await leerJsonLd(page);
    expect(tipos(grafo)).toEqual(["WebSite", "ProfessionalService", "Person", "Service", "BreadcrumbList"]);

    const servicio = grafo.find((n) => n["@type"] === "Service")!;
    expect(servicio.serviceType).toBe("Bot de WhatsApp para consultas de precio y stock");
    expect(servicio.provider).toEqual({ "@id": "https://pobit.com.ar/#negocio" });
    expect(servicio.offers).toMatchObject({ "@type": "Offer", priceSpecification: { priceCurrency: "USD" } });

    const migas = grafo.find((n) => n["@type"] === "BreadcrumbList")!;
    expect((migas.itemListElement as unknown[]).length).toBe(3);
  });

  for (const slug of ["automatizacion-y-tableros", "sistemas-a-medida"]) {
    test(`/servicios/${slug}/ no tiene Offer`, async ({ page }) => {
      await page.goto(`/servicios/${slug}/`);
      const { "@graph": grafo } = await leerJsonLd(page);
      expect(tipos(grafo)).toContain("Service");
      expect(JSON.stringify(grafo)).not.toContain("Offer");
    });
  }

  test("las páginas que no son de servicio no llevan Service", async ({ page }) => {
    await page.goto("/servicios/");
    expect(tipos((await leerJsonLd(page))["@graph"])).not.toContain("Service");
  });
});

test.describe("head", () => {
  for (const ruta of rutas) {
    test(`${ruta}: canonical, og:url, og:type y twitter:card`, async ({ page }) => {
      await page.goto(ruta);
      const canonica = await page.locator('link[rel="canonical"]').getAttribute("href");
      expect(canonica).toBe(`https://pobit.com.ar${ruta}`);
      expect(canonica!.endsWith("/")).toBe(true);
      await expect(page.locator('meta[property="og:url"]')).toHaveAttribute("content", canonica!);
      await expect(page.locator('meta[property="og:type"]')).toHaveAttribute("content", "website");
      await expect(page.locator('meta[name="twitter:card"]')).toHaveAttribute("content", "summary");
      // Sin imagen todavía: no se declara og:image.
      await expect(page.locator('meta[property="og:image"]')).toHaveCount(0);
    });

    test(`${ruta}: título de hasta 60, descripción de hasta 160 y un solo h1`, async ({ page }) => {
      await page.goto(ruta);
      const titulo = await page.title();
      const descripcion = (await page.locator('meta[name="description"]').getAttribute("content")) ?? "";
      expect(titulo.length).toBeGreaterThan(0);
      expect(titulo.length).toBeLessThanOrEqual(60);
      expect(descripcion.length).toBeGreaterThan(0);
      expect(descripcion.length).toBeLessThanOrEqual(160);
      await expect(page.getByRole("heading", { level: 1 })).toHaveCount(1);
    });
  }

  test("los títulos y las descripciones no se repiten entre páginas", async ({ page }) => {
    const titulos: string[] = [];
    const descripciones: string[] = [];
    for (const ruta of rutas) {
      await page.goto(ruta);
      titulos.push(await page.title());
      descripciones.push((await page.locator('meta[name="description"]').getAttribute("content")) ?? "");
    }
    expect(new Set(titulos).size).toBe(rutas.length);
    expect(new Set(descripciones).size).toBe(rutas.length);
  });
});

test.describe("robots y sitemap", () => {
  test("robots.txt permite todo, nombra a los buscadores de IA y apunta al sitemap", async ({ request }) => {
    const respuesta = await request.get("/robots.txt");
    expect(respuesta.status()).toBe(200);
    const texto = await respuesta.text();
    for (const bot of ["*", "OAI-SearchBot", "Claude-SearchBot", "PerplexityBot"]) {
      expect(texto).toContain(`User-agent: ${bot}`);
    }
    expect(texto).not.toMatch(/^Disallow:\s*\S/m);
    expect(texto).toContain("Sitemap: https://pobit.com.ar/sitemap-index.xml");
  });

  test("el sitemap-index existe y lista las mismas urls con barra final", async ({ request }) => {
    const indice = await request.get("/sitemap-index.xml");
    expect(indice.status()).toBe(200);
    const sitemap = await request.get("/sitemap-0.xml");
    const xml = await sitemap.text();
    for (const ruta of rutas) expect(xml).toContain(`<loc>https://pobit.com.ar${ruta}</loc>`);
  });
});
