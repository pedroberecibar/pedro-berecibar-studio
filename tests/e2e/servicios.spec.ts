import AxeBuilder from "@axe-core/playwright";
import { expect, test, type Page } from "@playwright/test";

const viewports = [
  { nombre: "360 px", width: 360, height: 740 },
  { nombre: "1280 px", width: 1280, height: 800 },
];

const servicios = [
  {
    slug: "consultas-por-whatsapp",
    h1: "Tu WhatsApp responde precio y stock solo, y te pasa lo que no sabe.",
    precio: /USD 400/,
  },
  {
    slug: "automatizacion-y-tableros",
    h1: "Las planillas se actualizan solas y ves en un tablero qué está pasando.",
    precio: /Se cotiza después del diagnóstico/,
  },
  {
    slug: "sistemas-a-medida",
    h1: "Un sistema propio, hecho para cómo trabajás, que reemplaza las planillas cruzadas.",
    precio: /Se cotiza después del diagnóstico/,
  },
];

// Las firmas se animan una vez al entrar: axe mide el estado final.
async function esperarAnimaciones(page: Page) {
  await page.waitForFunction(() => document.getAnimations().every((a) => a.playState !== "running"));
}

async function sinViolacionesDeAxe(page: Page) {
  await esperarAnimaciones(page);
  const resultados = await new AxeBuilder({ page }).analyze();
  expect(resultados.violations).toEqual([]);
}

for (const { nombre, width, height } of viewports) {
  test.describe(`servicios a ${nombre}`, () => {
    test.use({ viewport: { width, height } });

    test("la home muestra el índice con 2 filas que llevan a sus subpáginas", async ({ page }) => {
      await page.goto("/");
      const indice = page.getByRole("region", { name: "¿Tu problema es otro?" });
      const filas = indice.getByRole("listitem");
      await expect(filas).toHaveCount(2);
      await expect(indice.getByRole("link", { name: /Ver el servicio\s*: Automatización y tableros/ })).toHaveAttribute(
        "href",
        "/servicios/automatizacion-y-tableros",
      );
      await expect(indice.getByRole("link", { name: /Ver el servicio\s*: Sistemas a medida/ })).toHaveAttribute(
        "href",
        "/servicios/sistemas-a-medida",
      );
      await expect(indice.getByRole("link", { name: /Consultas por WhatsApp/ })).toHaveCount(0);

      await filas.first().getByRole("link").click();
      await expect(page).toHaveURL(/\/servicios\/automatizacion-y-tableros\/?$/);
      await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
    });

    test("la home no tiene violaciones de axe con el índice", async ({ page }) => {
      await page.goto("/");
      await sinViolacionesDeAxe(page);
    });

    test("/servicios lista las 3 líneas, empezando por el piloto", async ({ page }) => {
      await page.goto("/servicios");
      await expect(page.getByRole("heading", { level: 1 })).toHaveText("Tres servicios para trabajar menos a mano.");
      const filas = page.getByRole("region", { name: "Servicios" }).getByRole("listitem");
      await expect(filas).toHaveCount(3);
      await expect(filas.first().getByRole("link")).toHaveAttribute("href", "/servicios/consultas-por-whatsapp");
      await sinViolacionesDeAxe(page);
    });

    for (const s of servicios) {
      test(`/servicios/${s.slug}: h1, precio y axe`, async ({ page }) => {
        await page.goto(`/servicios/${s.slug}`);
        await expect(page.getByRole("heading", { level: 1 })).toHaveText(s.h1);
        const precio = page.getByRole("region", { name: "Plazo y precio." });
        await expect(precio).toContainText(s.precio);
        if (s.slug !== "consultas-por-whatsapp") await expect(precio).not.toContainText("USD");

        // El soporte sale de oferta.ts y el índice no repite el servicio actual.
        await expect(page.getByRole("region", { name: "Después del proyecto." })).toContainText("USD 80 por mes");
        const otros = page.getByRole("region", { name: "Otros servicios" }).getByRole("listitem");
        await expect(otros).toHaveCount(2);
        await expect(page.getByRole("region", { name: "Otros servicios" }).locator(`a[href="/servicios/${s.slug}"]`)).toHaveCount(0);

        await sinViolacionesDeAxe(page);
      });
    }
  });
}
