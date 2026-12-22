import { expect, test, type Page } from "@playwright/test";

const textoDe = async (page: Page, nombre: string) => {
  const href = await page.locator("#contacto").getByRole("link", { name: nombre }).getAttribute("href");
  return new URL(href!).searchParams.get("text");
};

test.describe("cierre y pie", () => {
  test("la home pide la reunión por WhatsApp mientras no haya agenda", async ({ page }) => {
    await page.goto("/");
    const contacto = page.getByRole("region", { name: "Una reunión de 20 minutos, sin costo" });
    await expect(contacto).toContainText("Cada consulta la respondo personalmente.");
    await expect(contacto).not.toContainText("diagnóstico");
    // En la home el cierre también presenta a Pedro. Un solo botón, y LinkedIn como link chico.
    await expect(contacto.getByRole("heading", { level: 3, name: "Soy Pedro, de Córdoba" })).toBeVisible();
    await expect(contacto.getByRole("link")).toHaveText(["Pedí la reunión por WhatsApp", "LinkedIn"]);
    expect(await textoDe(page, "Pedí la reunión por WhatsApp")).toBe(
      "Hola Pedro, quiero agendar la reunión de 20 minutos (desde la home).",
    );
  });

  test("la subpágina nombra su servicio en el mensaje, y la del bot usa el de la home", async ({ page }) => {
    await page.goto("/servicios/automatizacion-y-tableros");
    await expect(page.locator("#contacto")).toContainText("cómo se hace hoy esta tarea");
    expect(await textoDe(page, "Pedí la reunión por WhatsApp")).toBe(
      "Hola Pedro, quiero agendar la reunión de 20 minutos sobre automatización de planillas (desde /servicios/automatizacion-y-tableros).",
    );

    await page.goto("/servicios/consultas-por-whatsapp");
    expect(await textoDe(page, "Pedí la reunión por WhatsApp")).toBe(
      "Hola Pedro, quiero agendar la reunión de 20 minutos (desde /servicios/consultas-por-whatsapp).",
    );
  });

  test("el pie enlaza los tres servicios y los contactos que existen", async ({ page }) => {
    await page.goto("/");
    const pie = page.getByRole("contentinfo");
    const servicios = pie.getByRole("navigation", { name: "Servicios" }).getByRole("link");
    await expect(servicios).toHaveText(["Bot de WhatsApp", "Automatización de planillas", "Sistemas a medida"]);
    await expect(pie.getByRole("link", { name: "Consultá por WhatsApp" })).toHaveAttribute("href", /wa\.me/);
    await expect(pie.getByRole("link", { name: "LinkedIn" })).toHaveAttribute("href", /linkedin\.com/);
    await expect(pie.getByRole("link", { name: /GitHub|@/ })).toHaveCount(0);
  });
});
