import AxeBuilder from "@axe-core/playwright";
import { expect, test, type Page } from "@playwright/test";

const enlaces = [
  { texto: "Servicios", href: "/servicios" },
  { texto: "Cómo trabajo", href: "/#como-funciona" },
  { texto: "Precio", href: "/#precio" },
  { texto: "Preguntas", href: "/#preguntas" },
  { texto: "Sobre mí", href: "/#sobre-mi" },
];

async function esperarAnimaciones(page: Page) {
  // La charla del hero se anima una vez al entrar: axe mide el estado final. El riel del método, atado al scroll, se descarta.
  await page.waitForFunction(() =>
    document.getAnimations().every((a) => a.timeline !== document.timeline || a.playState !== "running"),
  );
}

test.describe("navegación a 360 px", () => {
  test.use({ viewport: { width: 360, height: 740 } });

  test("el menú abre y cierra con el teclado, sin violaciones de axe", async ({ page }) => {
    await page.goto("/");
    await esperarAnimaciones(page);

    const boton = page.getByRole("button", { name: "Menú" });
    const menu = page.getByRole("navigation", { name: "Principal" });

    await expect(boton).toBeVisible();
    await expect(boton).toHaveAttribute("aria-expanded", "false");
    await expect(boton).toHaveAttribute("aria-controls", "menu-principal");
    await expect(menu).toBeHidden();

    // El objetivo táctil mide al menos 44 px.
    const caja = await boton.boundingBox();
    expect(caja?.height).toBeGreaterThanOrEqual(44);
    expect(caja?.width).toBeGreaterThanOrEqual(44);

    // Abre con el teclado y el foco pasa al primer link.
    await boton.focus();
    await page.keyboard.press("Enter");
    await expect(boton).toHaveAttribute("aria-expanded", "true");
    await expect(menu).toBeVisible();
    await expect(menu.getByRole("link", { name: "Servicios" })).toBeFocused();

    for (const { texto, href } of enlaces) {
      const link = menu.getByRole("link", { name: texto, exact: true });
      await expect(link).toHaveAttribute("href", href);
      expect((await link.boundingBox())?.height).toBeGreaterThanOrEqual(44);
    }

    const resultados = await new AxeBuilder({ page }).analyze();
    expect(resultados.violations).toEqual([]);

    // Escape cierra y devuelve el foco al botón.
    await page.keyboard.press("Escape");
    await expect(boton).toHaveAttribute("aria-expanded", "false");
    await expect(menu).toBeHidden();
    await expect(boton).toBeFocused();

    // Con el menú cerrado también pasa axe.
    const cerrado = await new AxeBuilder({ page }).analyze();
    expect(cerrado.violations).toEqual([]);
  });

  test("elegir un link cierra el menú y lleva a la sección", async ({ page }) => {
    await page.goto("/");
    await esperarAnimaciones(page);

    const boton = page.getByRole("button", { name: "Menú" });
    const menu = page.getByRole("navigation", { name: "Principal" });

    await boton.click();
    await expect(menu).toBeVisible();
    await menu.getByRole("link", { name: "Precio", exact: true }).click();

    await expect(page).toHaveURL(/\/#precio$/);
    await expect(menu).toBeHidden();
    await expect(boton).toHaveAttribute("aria-expanded", "false");
    await expect(page.locator("#precio")).toBeInViewport();
  });
});

test.describe("navegación a 1280 px", () => {
  test.use({ viewport: { width: 1280, height: 800 } });

  test("muestra los cinco links sin botón de menú y sin violaciones de axe", async ({ page }) => {
    await page.goto("/");
    await esperarAnimaciones(page);

    const menu = page.getByRole("navigation", { name: "Principal" });
    await expect(page.getByRole("button", { name: "Menú" })).toBeHidden();
    await expect(menu).toBeVisible();

    for (const { texto, href } of enlaces) {
      await expect(menu.getByRole("link", { name: texto, exact: true })).toHaveAttribute("href", href);
    }

    const resultados = await new AxeBuilder({ page }).analyze();
    expect(resultados.violations).toEqual([]);
  });

  test("el link Precio lleva a /#precio", async ({ page }) => {
    await page.goto("/");
    await esperarAnimaciones(page);

    await page
      .getByRole("navigation", { name: "Principal" })
      .getByRole("link", { name: "Precio", exact: true })
      .click();

    await expect(page).toHaveURL(/\/#precio$/);
    await expect(page.locator("#precio")).toBeInViewport();
  });

  test("el hero enlaza a los servicios", async ({ page }) => {
    await page.goto("/");
    await expect(page.getByRole("link", { name: /Otros servicios: automatización de planillas y sistemas de gestión a medida/ })).toHaveAttribute(
      "href",
      "/servicios",
    );
  });
});
