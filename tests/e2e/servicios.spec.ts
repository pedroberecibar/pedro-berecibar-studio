import AxeBuilder from "@axe-core/playwright";
import { expect, test, type Page } from "@playwright/test";

const viewports = [
  { nombre: "360 px", width: 360, height: 740 },
  { nombre: "1280 px", width: 1280, height: 800 },
];

const servicios = [
  {
    slug: "consultas-por-whatsapp",
    preguntas: 3,
    mensaje: "de 20 minutos (desde",
    h1: "Bot de WhatsApp para consultas de precio y stock",
    bajada: "deriva a una persona lo que no puede resolver",
    apoyo: "Para cuando las mismas preguntas de precio y stock",
    soporte: /desde USD 80 por mes/,
    precio: /USD 400/,
    marca: "se responden en el momento",
  },
  {
    slug: "automatizacion-y-tableros",
    preguntas: 4,
    mensaje: "sobre automatización de planillas (desde",
    h1: "Automatización de planillas y reportes",
    bajada: "Actualiza tus planillas automáticamente",
    apoyo: "Para cuando la lista del proveedor se copia a mano",
    soporte: /con condiciones que se acuerdan en la propuesta/,
    precio: /Se cotiza después del relevamiento/,
    marca: "se actualiza automáticamente y marca qué cambió",
  },
  {
    slug: "sistemas-a-medida",
    preguntas: 4,
    mensaje: "sobre sistemas a medida (desde",
    h1: "Sistemas de gestión a medida",
    bajada: "Un sistema para pedidos, stock, turnos u órdenes de trabajo",
    apoyo: "Para cuando cada persona lleva su propia planilla",
    soporte: /con condiciones que se acuerdan en la propuesta/,
    precio: /Se cotiza después del relevamiento/,
    marca: "El estado de un pedido se consulta sin preguntarle a nadie",
  },
];

// Las firmas se animan una vez al entrar: axe mide el estado final. El riel del método, atado al scroll, se descarta.
async function esperarAnimaciones(page: Page) {
  await page.waitForFunction(() => document.getAnimations().every((a) => a.timeline !== document.timeline || a.playState !== "running"));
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
      // Va al pie de la banda del método, sin fondo propio y con un h3: no abre un bloque nuevo.
      const indice = page.locator("#como-funciona").getByRole("region", { name: "Otros servicios" });
      await expect(indice.getByRole("heading", { level: 3, name: "Otros servicios" })).toBeVisible();
      await expect(indice).toHaveCSS("background-color", "rgba(0, 0, 0, 0)");
      await expect(indice.getByRole("list").first()).toHaveAttribute("data-variante", "en-banda");
      const filas = indice.getByRole("listitem");
      await expect(filas).toHaveCount(2);
      // La línea de plazo y precio es solo de /servicios.
      await expect(indice).not.toContainText("se cotiza en la propuesta");
      await expect(indice.getByRole("link", { name: /Ver el servicio\s*: Automatización de planillas y reportes/ })).toHaveAttribute(
        "href",
        "/servicios/automatizacion-y-tableros",
      );
      await expect(indice.getByRole("link", { name: /Ver el servicio\s*: Sistemas de gestión a medida/ })).toHaveAttribute(
        "href",
        "/servicios/sistemas-a-medida",
      );
      await expect(indice.getByRole("link", { name: /Bot de WhatsApp/ })).toHaveCount(0);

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
      await expect(page.getByRole("heading", { level: 1 })).toHaveText("Servicios de automatización y software para pymes");
      const filas = page.getByRole("region", { name: "Servicios" }).getByRole("listitem");
      await expect(filas).toHaveCount(3);
      await expect(filas.nth(0)).toContainText("Piloto de 3 semanas · desde USD 400");
      await expect(filas.nth(1)).toContainText("Por etapas · se cotiza en la propuesta");
      await expect(filas.nth(2)).toContainText("Por etapas · se cotiza en la propuesta");
      await expect(filas.first().getByRole("link")).toHaveAttribute("href", "/servicios/consultas-por-whatsapp");
      await expect(page.getByRole("region", { name: "¿Cuál corresponde a tu caso?" })).toContainText(
        "Los servicios se pueden combinar",
      );
      await sinViolacionesDeAxe(page);
    });

    for (const s of servicios) {
      test(`/servicios/${s.slug}: h1, precio y axe`, async ({ page }) => {
        await page.goto(`/servicios/${s.slug}`);
        await expect(page.getByRole("heading", { level: 1 })).toHaveText(s.h1);
        await expect(page.getByRole("main")).toContainText(s.bajada);
        await expect(page.getByRole("main")).toContainText(s.apoyo);
        const tarjeta = page.getByRole("region", { name: "Alcance, plazo y precio" });
        await expect(tarjeta.getByRole("heading", { level: 3 })).toHaveText([
          "Incluye",
          "No incluye",
          "Para quién es",
          "Cómo se mide el resultado",
          "Después del proyecto",
        ]);
        await expect(tarjeta).toContainText(s.precio);
        // Fuera del bot no hay ningún monto: ni precio, ni soporte, ni garantía del piloto.
        if (s.slug === "consultas-por-whatsapp") await expect(tarjeta).toContainText("Garantía");
        else await expect(tarjeta).not.toContainText(/USD|Garantía/);
        await expect(tarjeta.locator("[data-soporte]")).toContainText(s.soporte);

        // El índice no repite el servicio actual.
        const otros = page.getByRole("region", { name: "Otros servicios" }).getByRole("listitem");
        await expect(otros).toHaveCount(2);
        await expect(page.getByRole("region", { name: "Otros servicios" }).locator(`a[href="/servicios/${s.slug}"]`)).toHaveCount(0);

        await sinViolacionesDeAxe(page);
      });

      test(`/servicios/${s.slug}: promesa y antes y después`, async ({ page }) => {
        await page.goto(`/servicios/${s.slug}`);
        const ctas = page.getByRole("main").getByRole("link", { name: "Agendá una reunión sin costo" });
        // Uno en la promesa y otro en la tarjeta.
        await expect(ctas).toHaveCount(2);
        for (const cta of await ctas.all()) await expect(cta).toHaveAttribute("href", "#contacto");
        await expect(page.locator('a[href="#alcance"]')).toContainText(
          s.slug === "consultas-por-whatsapp" ? "Piloto de 3 semanas desde USD 400" : "Se cotiza por etapas",
        );
        await expect(page.locator("#alcance")).toHaveCount(1);

        const contraste = page.getByRole("region", { name: "Antes y después" });
        await expect(contraste.getByRole("heading", { level: 3 })).toHaveText(["Antes", "Después"]);
        // El resaltador marca una frase de "después": si el texto del servicio cambia, este test avisa.
        await expect(contraste.locator("mark")).toHaveText(s.marca);
        await expect(page.getByRole("main")).not.toContainText(/diagnóstico|sin cobrarte/);
      });

      test(`/servicios/${s.slug}: oferta, preguntas y cierre`, async ({ page }) => {
        await page.goto(`/servicios/${s.slug}`);

        // En celular el plazo y el precio van antes que el detalle; en escritorio, al costado derecho.
        const tarjeta = page.getByRole("region", { name: "Alcance, plazo y precio" });
        const precio = (await tarjeta.locator("dl").boundingBox())!;
        const incluye = (await tarjeta.getByRole("heading", { name: "Incluye", exact: true }).boundingBox())!;
        if (width < 1024) expect(precio.y).toBeLessThan(incluye.y);
        else expect(precio.x).toBeGreaterThan(incluye.x + incluye.width);

        const preguntas = page.getByRole("region", { name: "Preguntas sobre este servicio" });
        await expect(preguntas.locator("details")).toHaveCount(s.preguntas);
        await expect(preguntas.locator("[data-mov], [data-escena]")).toHaveCount(0);

        const cierre = page.getByRole("region", { name: "Una reunión de 20 minutos, sin costo" });
        await expect(cierre.getByRole("heading", { level: 3 })).toHaveText("Soy Pedro, de Córdoba");
        const whatsapp = await cierre.getByRole("link", { name: "Pedí la reunión por WhatsApp" }).getAttribute("href");
        expect(new URL(whatsapp!).searchParams.get("text")).toContain(s.mensaje);

        // Regla de ritmo: dos bloques contiguos no comparten fondo.
        const fondos = await page
          .locator("main > section")
          .evaluateAll((els) => els.map((el) => getComputedStyle(el).backgroundColor));
        expect(fondos).toHaveLength(6);
        fondos.slice(1).forEach((fondo, i) => expect(fondo, `bloques ${i + 1} y ${i + 2}`).not.toBe(fondos[i]));
      });
    }
  });
}
