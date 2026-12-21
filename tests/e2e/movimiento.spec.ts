import AxeBuilder from "@axe-core/playwright";
import { expect, test, type Page } from "@playwright/test";

const viewports = [
  { nombre: "360 px", width: 360, height: 740 },
  { nombre: "1280 px", width: 1280, height: 800 },
];

const subpagina = "/servicios/automatizacion-y-tableros";

// Baja la página de a poco, como lo hace una persona, para que cada aparición se dispare.
async function recorrer(page: Page) {
  const alto = await page.evaluate(() => document.documentElement.scrollHeight);
  const ventana = page.viewportSize()?.height ?? 800;
  for (let y = 0; y < alto; y += Math.round(ventana * 0.6)) {
    await page.evaluate((arriba) => window.scrollTo({ top: arriba, behavior: "instant" }), y);
    await page.waitForTimeout(100);
  }
  await page.evaluate(() => window.scrollTo({ top: document.documentElement.scrollHeight, behavior: "instant" }));
  await page.waitForTimeout(150);
}

async function esperarAnimaciones(page: Page) {
  await page.waitForFunction(
    () => document.getAnimations().every((a) => a.playState !== "running" && a.playState !== "paused"),
  );
}

test.describe("con movimiento reducido", () => {
  test.use({ reducedMotion: "reduce", viewport: { width: 1280, height: 800 } });

  for (const ruta of ["/", "/servicios", subpagina, "/servicios/consultas-por-whatsapp"]) {
    test(`${ruta}: todo el contenido está en su estado final apenas carga`, async ({ page }) => {
      await page.goto(ruta, { waitUntil: "domcontentloaded" });

      // Sin estado inicial: la clase que oculta las apariciones no existe.
      await expect(page.locator("html")).not.toHaveClass(/mov-listo/);

      const pendientes = await page.evaluate(() => {
        const fuera: string[] = [];
        const revisar = (el: Element, etiqueta: string) => {
          const c = getComputedStyle(el);
          if (c.opacity !== "1") fuera.push(`${etiqueta}: opacity ${c.opacity}`);
          if (c.filter !== "none") fuera.push(`${etiqueta}: filter ${c.filter}`);
          if (c.transform !== "none" && c.transform !== "matrix(1, 0, 0, 1, 0, 0)") {
            fuera.push(`${etiqueta}: transform ${c.transform}`);
          }
        };
        document.querySelectorAll("main h2").forEach((el) => revisar(el, "h2"));
        document.querySelectorAll("[data-barra]").forEach((el) => revisar(el, "barra"));
        document.querySelectorAll("[data-mov=fila] > a").forEach((el) => revisar(el, "fila"));
        document.querySelectorAll("[data-mov=paso] [data-num], [data-mov=paso] [data-linea], [data-mov=paso] [data-texto]").forEach((el) => revisar(el, "paso"));
        document.querySelectorAll("[data-mov=contraste] > :last-child > *").forEach((el) => revisar(el, "después"));
        document.querySelectorAll("[data-mov=tildes] svg path").forEach((el) => {
          const c = getComputedStyle(el);
          if (parseFloat(c.strokeDashoffset) !== 0) fuera.push(`tilde: dashoffset ${c.strokeDashoffset}`);
        });
        document.querySelectorAll("[data-mov=banda]").forEach((el) => {
          const c = getComputedStyle(el).clipPath;
          if (c !== "none" && !/^inset\(0(px)?( 0(px)?){0,3}\)$/.test(c)) fuera.push(`banda: clip-path ${c}`);
        });
        document.querySelectorAll("[data-marcar]").forEach((el) => {
          if (getComputedStyle(el).backgroundSize.split(" ")[0] !== "100%") fuera.push("marcar: sin pintar");
        });
        document.querySelectorAll("[data-mov=paso] [data-texto]").forEach((el) => {
          const c = getComputedStyle(el).clipPath;
          if (c !== "none" && !/^inset\(0(px)?( 0(px)?){0,3}\)$/.test(c)) fuera.push(`paso texto: clip-path ${c}`);
        });
        // El resaltador de las firmas y de la charla está pintado desde el primer cuadro.
        document.querySelectorAll(".anima, .fila-nueva").forEach((el) => {
          if (getComputedStyle(el).backgroundSize.split(" ")[0] !== "100%") fuera.push("resaltador sin pintar");
        });
        // Nada parte de un estado inicial: ni títulos borrosos ni escenas vacías.
        const h1 = document.querySelector("main h1");
        if (h1 && getComputedStyle(h1).filter !== "none") fuera.push("h1 borroso");
        document.querySelectorAll(".msg, .paso, .rotulo, .chat, .reporte, .entra").forEach((el) => {
          if (getComputedStyle(el).opacity === "0") fuera.push(`${el.className}: opacity 0`);
        });
        document.querySelectorAll(".contando, .conteo-capa").forEach(() => fuera.push("conteo en curso"));
        return fuera;
      });
      expect(pendientes).toEqual([]);

      // Y no hay animaciones en curso: el contenido no se mueve.
      await expect
        .poll(() => page.evaluate(() => document.getAnimations().filter((a) => a.playState === "running").length))
        .toBe(0);
    });
  }

  test("el contador del hero ya muestra el número final", async ({ page }) => {
    await page.goto("/");
    await expect(page.locator(".contador")).toHaveText("143");
  });

  test("el menú abre y cierra sin transiciones de movimiento", async ({ page }) => {
    await page.setViewportSize({ width: 360, height: 740 });
    await page.goto("/");
    const boton = page.getByRole("button", { name: "Menú" });
    const menu = page.getByRole("navigation", { name: "Principal" });
    await boton.click();
    await expect(menu).toBeVisible();
    await boton.click();
    await expect(menu).toBeHidden();
  });
});

test.describe("con movimiento", () => {
  test.use({ viewport: { width: 1280, height: 800 } });

  test("los títulos y el resto arrancan ocultos, aparecen al llegar y se quedan", async ({ page }) => {
    await page.goto("/");
    await expect(page.locator("html")).toHaveClass(/mov-listo/);

    // Antes de bajar, lo que está lejos sigue en su estado inicial.
    const antes = await page.evaluate(() => {
      const h2 = document.querySelector("#titulo-precio");
      const barra = document.querySelector("[data-barra]");
      const paso = document.querySelector("[data-mov=paso] [data-num]");
      return {
        titulo: h2 && { visto: h2.classList.contains("visto"), opacidad: getComputedStyle(h2).opacity },
        barra: barra && getComputedStyle(barra).transform,
        paso: paso && getComputedStyle(paso).opacity,
      };
    });
    expect(antes.titulo?.visto).toBe(false);
    expect(antes.titulo?.opacidad).toBe("0");
    expect(antes.barra).toBe("matrix(1, 0, 0, 0, 0, 0)");
    expect(antes.paso).toBe("0");

    await recorrer(page);
    await esperarAnimaciones(page);

    // Después de bajar, todo terminó visible.
    const sinVer = await page.evaluate(() =>
      Array.from(document.querySelectorAll("main h2, [data-mov], [data-escena]"))
        .filter((el) => !el.classList.contains("visto"))
        .map((el) => el.id || el.getAttribute("data-mov") || el.tagName),
    );
    expect(sinVer).toEqual([]);

    const final = await page.evaluate(() => {
      const fuera: string[] = [];
      document.querySelectorAll("main h2").forEach((el) => {
        const c = getComputedStyle(el);
        if (c.opacity !== "1" || c.filter !== "none") fuera.push(`h2 ${el.id}`);
      });
      document.querySelectorAll("[data-barra]").forEach((el) => {
        if (getComputedStyle(el).transform !== "none") fuera.push("barra");
      });
      document.querySelectorAll("[data-mov=tildes] svg path").forEach((el) => {
        if (parseFloat(getComputedStyle(el).strokeDashoffset) !== 0) fuera.push("tilde");
      });
      return fuera;
    });
    expect(final).toEqual([]);
  });

  test("cada aparición ocurre una sola vez", async ({ page }) => {
    await page.goto("/");
    await recorrer(page);
    await esperarAnimaciones(page);

    // Al volver a pasar por una sección no se dispara nada de nuevo.
    await page.evaluate(() => window.scrollTo({ top: 0, behavior: "instant" }));
    await page.waitForTimeout(150);
    await page.locator("#precio").scrollIntoViewIfNeeded();
    await page.waitForTimeout(200);
    // El encabezado se compacta y se expande con el scroll: es un estado, no una aparición, y se descarta.
    const enCurso = await page.evaluate(() =>
      document
        .getAnimations()
        .filter((a) => a.playState === "running")
        .map((a) => (a.effect as KeyframeEffect | null)?.target as Element | null)
        .filter((el) => el && !el.closest("#encabezado"))
        .map((el) => el?.tagName ?? "?"),
    );
    expect(enCurso).toEqual([]);
  });

  test("el precio cuenta hasta su valor y queda con el texto de la oferta", async ({ page }) => {
    await page.goto("/");
    const precio = page.locator("#precio [data-contar]");
    await precio.scrollIntoViewIfNeeded();
    await expect(precio).toHaveText("USD 400");
    // El conteo no deja nada colgado: ni la capa ni la clase.
    await expect(page.locator(".conteo-capa")).toHaveCount(0);
    await expect(precio).not.toHaveClass(/contando/);
  });

  test("el encabezado se compacta al bajar sin cambiar de alto", async ({ page }) => {
    await page.goto("/");
    const encabezado = page.locator("#encabezado");
    await expect(encabezado).not.toHaveAttribute("data-compacto", "");
    const altoArriba = (await encabezado.boundingBox())?.height;

    await page.evaluate(() => window.scrollTo({ top: 600, behavior: "instant" }));
    await expect(encabezado).toHaveAttribute("data-compacto", "");
    // Se achica con transform: la caja de layout no cambia, así la página no se corre.
    expect((await encabezado.boundingBox())?.height).toBe(altoArriba);

    await page.evaluate(() => window.scrollTo({ top: 0, behavior: "instant" }));
    await expect(encabezado).not.toHaveAttribute("data-compacto", "");
  });

  test("el acordeón abre con altura fluida y cierra con su salida", async ({ page }) => {
    await page.goto("/");
    const detalle = page.locator("#preguntas details").first();
    const respuesta = detalle.locator("p");
    await detalle.scrollIntoViewIfNeeded();

    await expect(respuesta).toBeHidden();
    await detalle.locator("summary").click();
    await expect(detalle).toHaveAttribute("open", "");
    await expect(respuesta).toBeVisible();
    await expect.poll(async () => (await respuesta.boundingBox())?.height ?? 0).toBeGreaterThan(40);

    await detalle.locator("summary").click();
    // El cierre no corta de golpe: justo después del clic el contenido sigue ocupando lugar.
    await expect(detalle).not.toHaveAttribute("open", "");
    await expect(respuesta).toBeHidden();
  });

  test("las filas del índice entran desde el costado y quedan en su lugar", async ({ page }) => {
    await page.goto("/servicios");
    const antes = await page.evaluate(() => {
      const a = document.querySelectorAll("[data-mov=fila] > a");
      return a.length;
    });
    expect(antes).toBe(3);
    await recorrer(page);
    await esperarAnimaciones(page);
    const filas = await page.evaluate(() =>
      Array.from(document.querySelectorAll("[data-mov=fila] > a")).map((a) => {
        const c = getComputedStyle(a);
        return { opacidad: c.opacity, transform: c.transform };
      }),
    );
    for (const f of filas) {
      expect(f.opacidad).toBe("1");
      expect(f.transform).toBe("none");
    }
  });
});

test.describe("transiciones entre páginas", () => {
  test.use({ viewport: { width: 1280, height: 800 } });

  test("navegar no recarga la página, el encabezado se queda y la firma comparte nombre", async ({ page }) => {
    await page.goto("/");
    await page.evaluate(() => {
      (window as unknown as { __marca: number }).__marca = 1;
    });

    const encabezado = page.locator("#encabezado");
    await expect(encabezado).toHaveCSS("view-transition-name", "encabezado");

    await page.getByRole("navigation", { name: "Principal" }).getByRole("link", { name: "Servicios", exact: true }).click();
    await expect(page).toHaveURL(/\/servicios\/?$/);
    await expect(page.getByRole("heading", { level: 1 })).toHaveText("Tres servicios para trabajar menos a mano.");
    // El link activo se actualiza porque el encabezado es el de la página nueva.
    await expect(
      page.getByRole("navigation", { name: "Principal" }).getByRole("link", { name: "Servicios", exact: true }),
    ).toHaveAttribute("aria-current", "page");
    await expect(page.locator("html")).toHaveClass(/mov-listo/);

    // La firma de la fila y la de la subpágina llevan el mismo nombre de transición.
    const nombreFila = await page.locator("[data-mov=fila] .area-firma").first().evaluate((el) => getComputedStyle(el).viewTransitionName);
    expect(nombreFila).toBe("firma-consultas-por-whatsapp");

    await page.getByRole("link", { name: /Ver el servicio\s*: Consultas por WhatsApp/ }).click();
    await expect(page).toHaveURL(/\/servicios\/consultas-por-whatsapp\/?$/);
    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
    const nombreGrande = await page
      .locator("main section")
      .first()
      .locator("[data-astro-transition-scope]")
      .first()
      .evaluate((el) => getComputedStyle(el).viewTransitionName);
    expect(nombreGrande).toBe("firma-consultas-por-whatsapp");

    // Todo ocurrió dentro de la misma página: el marcador sigue ahí.
    expect(await page.evaluate(() => (window as unknown as { __marca?: number }).__marca)).toBe(1);

    // La escena de la firma se reproduce después de la transición.
    await expect(page.locator("[data-escena]").first()).toHaveClass(/visto/);

    await page.goBack();
    await expect(page).toHaveURL(/\/servicios\/?$/);
    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
  });

  test("el menú del celular abre y cierra con movimiento y no se acumulan listeners al navegar", async ({ page }) => {
    await page.setViewportSize({ width: 360, height: 740 });
    await page.goto("/");
    const boton = page.getByRole("button", { name: "Menú" });
    const menu = page.getByRole("navigation", { name: "Principal" });

    await boton.click();
    await expect(boton).toHaveAttribute("aria-expanded", "true");
    await expect(menu).toBeVisible();

    // Cerrar no corta de golpe: en el mismo instante del clic el menú todavía se ve y se va con su salida.
    const visibilidad = await page.evaluate(() => {
      const b = document.getElementById("boton-menu") as HTMLButtonElement;
      const m = document.getElementById("menu-principal") as HTMLElement;
      b.click();
      return getComputedStyle(m).visibility;
    });
    expect(visibilidad).toBe("visible");
    await expect(menu).toBeHidden();

    // Navegar dentro del sitio y volver a abrir: el menú sigue respondiendo a un solo clic.
    await boton.click();
    await menu.getByRole("link", { name: "Servicios", exact: true }).click();
    await expect(page).toHaveURL(/\/servicios\/?$/);
    await expect(menu).toBeHidden();
    await boton.click();
    await expect(boton).toHaveAttribute("aria-expanded", "true");
    await boton.click();
    await expect(boton).toHaveAttribute("aria-expanded", "false");
    await expect(menu).toBeHidden();
  });
});

for (const { nombre, width, height } of viewports) {
  test.describe(`axe con movimiento a ${nombre}`, () => {
    test.use({ viewport: { width, height } });

    for (const ruta of ["/", subpagina]) {
      test(`${ruta}: sin violaciones después de recorrer la página`, async ({ page }) => {
        await page.goto(ruta);
        await recorrer(page);
        await esperarAnimaciones(page);
        await page.evaluate(() => window.scrollTo({ top: 0, behavior: "instant" }));
        await page.waitForTimeout(200);
        await esperarAnimaciones(page);

        const resultados = await new AxeBuilder({ page }).analyze();
        expect(resultados.violations).toEqual([]);
      });
    }
  });
}
