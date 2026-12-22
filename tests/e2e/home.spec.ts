import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

const viewports = [
  { nombre: "360 px", width: 360, height: 740 },
  { nombre: "1280 px", width: 1280, height: 800 },
];

for (const { nombre, width, height } of viewports) {
  test.describe(`home a ${nombre}`, () => {
    test.use({ viewport: { width, height } });

    test("muestra el h1 y no tiene violaciones de axe", async ({ page }) => {
      await page.goto("/");

      await expect(page.locator("html")).toHaveAttribute("lang", "es");
      await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
      await expect(page.getByRole("heading", { level: 1 })).toHaveText(
        "Tu WhatsApp responde precio y stock automáticamente",
      );

      // La charla del hero se anima una vez, cuando se ve: axe mide el estado final.
      const escena = page.locator("[data-escena]").first();
      await escena.evaluate((el) => el.scrollIntoView({ block: "center", behavior: "instant" }));
      await expect(escena).toHaveClass(/visto/);
      await expect(escena.locator(".ficha")).toHaveClass(/visto/);
      // El riel del método va atado al scroll y no termina nunca: se descarta.
      await page.waitForFunction(() =>
        document.getAnimations().every((a) => a.timeline !== document.timeline || a.playState !== "running"),
      );

      const resultados = await new AxeBuilder({ page }).analyze();
      expect(resultados.violations).toEqual([]);
    });
  });
}

test("el hero lleva al contacto, a WhatsApp con el mensaje cargado y al precio", async ({ page }) => {
  await page.goto("/");
  const hero = page.getByRole("region", { name: "Tu WhatsApp responde precio y stock automáticamente" });
  await expect(hero.getByRole("link", { name: "Agendá una reunión sin costo" })).toHaveAttribute("href", "#contacto");
  const whatsapp = await hero.getByRole("link", { name: "Consultá por WhatsApp" }).getAttribute("href");
  expect(new URL(whatsapp!).searchParams.get("text")).toBe(
    "Hola Pedro, quiero consultar por el bot de WhatsApp para mi comercio (desde la home).",
  );
  await expect(
    hero.getByRole("link", { name: "Piloto de 3 semanas desde USD 400, con garantía por escrito" }),
  ).toHaveAttribute("href", "#precio");
});

test("en el celular el teléfono asoma en la primera pantalla y nada se desborda", async ({ page }) => {
  for (const { width, height } of [{ width: 390, height: 844 }, { width: 320, height: 640 }]) {
    await page.setViewportSize({ width, height });
    await page.goto("/");
    await page.evaluate(() => document.fonts.ready);
    // La palabra más larga del título tiene que entrar en la columna.
    const columna = await page.locator("#titulo-hero").evaluate((el) => {
      const texto = document.createRange();
      texto.selectNodeContents(el);
      return texto.getBoundingClientRect().right;
    });
    expect(columna).toBeLessThanOrEqual(width - 20);
    if (width === 390) {
      const telefono = await page.locator("[data-escena] figure").first().boundingBox();
      expect(height - telefono!.y).toBeGreaterThan(100);
    }
  }
});
