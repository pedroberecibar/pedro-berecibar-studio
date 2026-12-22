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
        "Tu WhatsApp responde precio y stock solo.",
      );

      // La charla del hero se anima una vez al entrar: axe mide el estado final.
      // El riel del método va atado al scroll y no termina nunca: se descarta.
      await page.waitForFunction(() =>
        document.getAnimations().every((a) => a.timeline !== document.timeline || a.playState !== "running"),
      );

      const resultados = await new AxeBuilder({ page }).analyze();
      expect(resultados.violations).toEqual([]);
    });
  });
}
