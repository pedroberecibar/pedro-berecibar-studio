import { expect, test, type Page } from "@playwright/test";

// Política de movimiento reducido: menos y más suave, pero no apagado. Este archivo vigila las dos mitades:
// que haya movimiento, y que ninguna animación toque una propiedad fuera de la lista blanca.

const subpagina = "/servicios/automatizacion-y-tableros";

interface Registro {
  infracciones: string[];
  vistas: string[];
}

// Mira document.getAnimations() en cada cuadro (incluye transiciones CSS y los pseudo-elementos del cruce de páginas).
// Los tokens espaciales valen 0 o 1 con movimiento reducido, así que un keyframe puede nombrar `transform` sin mover
// nada: cuenta como animada solo la propiedad cuyo valor cambia.
async function vigilar(page: Page) {
  await page.addInitScript(() => {
    const permitidas = new Set(["opacity", "backgroundSize", "color", "backgroundColor", "strokeDashoffset"]);
    const meta = new Set(["offset", "computedOffset", "easing", "composite"]);
    const infracciones = new Set<string>();
    const vistas = new Set<string>();

    const matriz = (valor: string) => {
      try {
        return new DOMMatrix(valor);
      } catch {
        return null;
      }
    };
    const normalizar = (prop: string, valor: string) => {
      if (prop === "transform" && matriz(valor)?.isIdentity) return "none";
      if (prop === "filter" && /^blur\(0(px)?\)$/.test(valor)) return "none";
      return valor;
    };
    // El llenado de una barra: solo cambia la escala vertical.
    const esLlenado = (valor: string) => {
      const m = matriz(valor);
      return !!m && m.is2D && m.a === 1 && m.b === 0 && m.c === 0 && m.e === 0 && m.f === 0;
    };

    const revisar = () => {
      for (const animacion of document.getAnimations()) {
        const efecto = animacion.effect as KeyframeEffect | null;
        const destino = efecto?.target;
        if (!efecto || !destino) continue;
        const cuadros = efecto.getKeyframes() as unknown as Record<string, string>[];
        const props = new Set(cuadros.flatMap((c) => Object.keys(c)).filter((p) => !meta.has(p)));
        for (const prop of props) {
          const valores = cuadros.filter((c) => prop in c).map((c) => normalizar(prop, String(c[prop])));
          if (new Set(valores).size < 2) continue;
          vistas.add(prop);
          if (permitidas.has(prop)) continue;
          if (prop === "transform" && destino.matches("[data-barra]") && valores.every(esLlenado)) continue;
          const quien = destino.id || destino.getAttribute("class") || destino.tagName;
          infracciones.add(`${prop} en ${quien}${efecto.pseudoElement ?? ""}: ${valores.join(" → ")}`);
        }
      }
      requestAnimationFrame(revisar);
    };
    requestAnimationFrame(revisar);
    (window as unknown as { __registro: () => Registro }).__registro = () => ({
      infracciones: [...infracciones],
      vistas: [...vistas],
    });
  });
}

const registro = (page: Page) =>
  page.evaluate(() => (window as unknown as { __registro: () => Registro }).__registro());

async function recorrer(page: Page) {
  const alto = await page.evaluate(() => document.documentElement.scrollHeight);
  const ventana = page.viewportSize()?.height ?? 800;
  for (let y = 0; y < alto; y += Math.round(ventana * 0.6)) {
    await page.evaluate((arriba) => window.scrollTo({ top: arriba, behavior: "instant" }), y);
    await page.waitForTimeout(120);
  }
  await page.evaluate(() => window.scrollTo({ top: document.documentElement.scrollHeight, behavior: "instant" }));
  await page.waitForTimeout(150);
}

async function esperarAnimaciones(page: Page) {
  await page.waitForFunction(() =>
    document.getAnimations().every((a) => a.playState !== "running" && a.playState !== "paused"),
  );
}

for (const { nombre, width, height } of [
  { nombre: "360 px", width: 360, height: 740 },
  { nombre: "1280 px", width: 1280, height: 800 },
]) {
  test.describe(`movimiento reducido a ${nombre}`, () => {
    test.use({ viewport: { width, height } });

    test.beforeEach(async ({ page }) => {
      await page.emulateMedia({ reducedMotion: "reduce" });
      await vigilar(page);
    });

    for (const ruta of ["/", "/servicios", subpagina, "/servicios/consultas-por-whatsapp"]) {
      test(`${ruta}: hay movimiento y solo anima propiedades de la lista blanca`, async ({ page }) => {
        await page.goto(ruta);
        await expect(page.locator("html")).toHaveAttribute("data-mov", "quieto");
        await expect(page.locator("html")).toHaveClass(/mov-listo/);
        await recorrer(page);
        await esperarAnimaciones(page);

        const { infracciones, vistas } = await registro(page);
        expect(infracciones).toEqual([]);
        expect(vistas).toContain("opacity");
        // El resaltador se sigue pintando: la home y todas las firmas lo llevan.
        expect(vistas).toContain("backgroundSize");
        if (ruta === "/") expect(vistas).toEqual(expect.arrayContaining(["transform", "strokeDashoffset"]));

        // Y todo termina a la vista.
        const ocultos = await page.evaluate(() =>
          Array.from(document.querySelectorAll("body [data-mov], body [data-mov] *, body [data-escena] *"))
            .filter((el) => !el.closest(".escribiendo") && !el.closest("details:not([open])"))
            .filter((el) => getComputedStyle(el).opacity === "0" || getComputedStyle(el).transform === "matrix(1, 0, 0, 0, 0, 0)")
            .map((el) => el.getAttribute("class") ?? el.tagName),
        );
        expect(ocultos).toEqual([]);
      });
    }

    test("los controles responden sin desplazar nada", async ({ page }) => {
      await page.goto("/");
      const nav = page.getByRole("navigation", { name: "Principal" });

      // Link de salto con el teclado, y foco.
      await page.keyboard.press("Tab");
      await page.waitForTimeout(100);

      // Menú (celular) o links con el puntero (escritorio).
      if (width < 1024) {
        const boton = page.getByRole("button", { name: "Menú" });
        await boton.click();
        await expect(nav).toBeVisible();
        await page.waitForTimeout(300);
        await boton.click();
        await expect(nav).toBeHidden();
      } else {
        await nav.getByRole("link", { name: "Precio", exact: true }).hover();
        await page.waitForTimeout(300);
      }

      // Botón apretado.
      await page.locator("#cta-hero").hover();
      await page.mouse.down();
      await page.waitForTimeout(150);
      await page.mouse.move(0, 0);
      await page.mouse.up();

      // Encabezado al bajar, y acordeón.
      const detalle = page.locator("#preguntas details").first();
      await detalle.scrollIntoViewIfNeeded();
      await detalle.locator("summary").click();
      await expect(detalle.locator("p")).toBeVisible();
      await page.waitForTimeout(250);
      await detalle.locator("summary").click();
      await expect(detalle.locator("p")).toBeHidden();

      // Fila del índice.
      const fila = page.locator("[data-mov=fila] > a").first();
      await fila.scrollIntoViewIfNeeded();
      await fila.hover();
      await page.waitForTimeout(400);

      expect((await registro(page)).infracciones).toEqual([]);
    });

    test("el cruce entre páginas funde solo con opacidad y sin morph", async ({ page }) => {
      await page.goto("/servicios");
      await recorrer(page);
      await esperarAnimaciones(page);
      await expect(page.locator("[data-firma]").first()).toHaveCSS("view-transition-name", "none");

      // Anota qué pseudo-elementos del cruce se animan.
      await page.evaluate(() => {
        const w = window as unknown as { __cruce: string[] };
        w.__cruce = [];
        const mirar = () => {
          for (const a of document.getAnimations()) {
            const pseudo = (a.effect as KeyframeEffect | null)?.pseudoElement ?? "";
            if (pseudo.startsWith("::view-transition") && !w.__cruce.includes(pseudo)) w.__cruce.push(pseudo);
          }
          requestAnimationFrame(mirar);
        };
        requestAnimationFrame(mirar);
      });
      await page.getByRole("link", { name: /Ver el servicio\s*: Automatización de planillas y reportes/ }).click();
      await expect(page).toHaveURL(/\/servicios\/automatizacion-y-tableros\/?$/);
      await expect(page.locator("html")).toHaveAttribute("data-mov", "quieto");
      await expect(page.locator("html")).not.toHaveAttribute("data-astro-transition", /.*/);

      const cruce = await page.evaluate(() => (window as unknown as { __cruce: string[] }).__cruce);
      expect(cruce.sort()).toEqual(["::view-transition-new(root)", "::view-transition-old(root)"]);
      // Las escenas de la página nueva también corren: se recorre entera para que ninguna quede en espera.
      await recorrer(page);
      await esperarAnimaciones(page);
      expect((await registro(page)).infracciones).toEqual([]);
    });
  });
}

test("el conteo no corre: el contador del hero ya muestra el número final", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  await expect(page.locator(".contador")).toHaveText("143");
  await expect(page.locator(".conteo-capa")).toHaveCount(0);
  // El dígito no rueda: no tiene animación ni el 2 de antes.
  const digito = await page.locator(".contador .digito").evaluate((el) => [
    getComputedStyle(el).animationName,
    getComputedStyle(el, "::before").content,
  ]);
  expect(digito).toEqual(["none", "none"]);
});

test("el conteo no corre: la cifra del reporte aparece con su valor final", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  const hoja = page.locator('[data-mov="cifra"]');
  // La cifra se ve desde el principio, también antes de llegar.
  await expect(hoja).not.toHaveClass(/visto/);
  await expect(hoja.locator("[data-contar]")).toHaveCSS("opacity", "1");
  await hoja.evaluate((el) => el.scrollIntoView({ block: "center", behavior: "instant" }));
  await expect(hoja).toHaveClass(/visto/);
  await expect(hoja.locator("[data-contar]")).toHaveText("143");
  await expect(hoja.locator(".contando, .conteo-capa")).toHaveCount(0);
});

test("cambiar la preferencia del sistema con la página abierta cambia el modo", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("/");
  const html = page.locator("html");
  const distancia = () => html.evaluate((el) => getComputedStyle(el).getPropertyValue("--distancia-media").trim());
  await expect(html).toHaveAttribute("data-mov", "pleno");
  expect(await distancia()).toBe("16px");

  await page.emulateMedia({ reducedMotion: "reduce" });
  await expect(html).toHaveAttribute("data-mov", "quieto");
  expect(parseFloat(await distancia())).toBe(0);
  await expect(page.locator(".contador")).toHaveText("143");

  await page.emulateMedia({ reducedMotion: "no-preference" });
  await expect(html).toHaveAttribute("data-mov", "pleno");
});
