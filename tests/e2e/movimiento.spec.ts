import AxeBuilder from "@axe-core/playwright";
import { expect, test, type Locator, type Page } from "@playwright/test";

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

// Sin animaciones pendientes adentro ni un conteo en curso. Espera larga a propósito: con la máquina cargada, 3 s de
// animación pueden tardar más de 5 s de reloj. Lo que dura la charla se mide aparte, con los tiempos declarados.
async function esperarAnimacionesDe(pieza: Locator) {
  await expect
    .poll(
      () =>
        pieza.evaluate(
          (el) =>
            el.querySelector(".conteo-capa") === null &&
            el.getAnimations({ subtree: true }).every((a) => a.playState === "finished"),
        ),
      { timeout: 15_000 },
    )
    .toBe(true);
}

// El movimiento reducido tiene su propio archivo: movimiento-reducido.spec.ts.

test.describe("con movimiento", () => {
  test.use({ viewport: { width: 1280, height: 800 } });

  test("los títulos están quietos; las piezas arrancan ocultas, aparecen al llegar y se quedan", async ({ page }) => {
    await page.goto("/");
    await expect(page.locator("html")).toHaveClass(/mov-listo/);
    await expect(page.locator("html")).toHaveAttribute("data-mov", "pleno");

    // Los títulos no esperan a nadie: están a la vista desde la carga y no tienen transición ni animación propias.
    const titulos = await page.evaluate(() =>
      Array.from(document.querySelectorAll("main h1, main h2")).map((el) => {
        const c = getComputedStyle(el);
        return [c.opacity, c.filter, c.transform, c.animationName, el.classList.contains("visto")];
      }),
    );
    expect(titulos.length).toBeGreaterThan(5);
    for (const t of titulos) expect(t).toEqual(["1", "none", "none", "none", false]);

    // Antes de bajar, lo que está lejos sigue en su estado inicial.
    const antes = await page.evaluate(() => {
      const reporte = document.querySelector("[data-mov=barras]");
      const barra = document.querySelector("[data-barra]");
      const paso = document.querySelector("[data-mov=paso] [data-num]");
      return {
        reporteVisto: reporte?.classList.contains("visto"),
        barra: barra && getComputedStyle(barra).transform,
        paso: paso && getComputedStyle(paso).opacity,
      };
    });
    expect(antes.reporteVisto).toBe(false);
    expect(antes.barra).toBe("matrix(1, 0, 0, 0, 0, 0)");
    expect(antes.paso).toBe("0");

    await recorrer(page);
    await esperarAnimaciones(page);

    // Después de bajar, todo terminó visible.
    const sinVer = await page.evaluate(() =>
      Array.from(document.querySelectorAll("body [data-mov], body [data-escena]"))
        .filter((el) => !el.classList.contains("visto"))
        .map((el) => el.id || el.getAttribute("data-mov") || el.tagName),
    );
    expect(sinVer).toEqual([]);

    const final = await page.evaluate(() => {
      const fuera: string[] = [];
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

  test("cada pieza anima lo suyo: ninguna aparece de golpe", async ({ page }) => {
    // Un estilo propio del componente puede pisar la transición global y la pieza aparece sin movimiento, sin que se note
    // en el estado final. Por eso se anotan las transiciones que de verdad corren.
    const piezas: Record<string, string> = {
      "[data-mov=paso] [data-num]": "opacity,transform",
      "[data-mov=paso] [data-linea]": "background-size",
      "[data-mov=paso] [data-texto]": "clip-path",
      "[data-mov=barras] [data-barra]": "transform",
      "[data-mov=cifra] [data-marcar]": "background-size",
      "[data-mov=lista] [data-marcar]": "background-size",
      "[data-mov=tildes] svg path": "stroke-dashoffset",
      "[data-mov=fila] > a": "opacity,transform",
      "[data-mov=banda]": "clip-path",
      "[data-mov=contraste] > :last-child > *": "opacity,transform",
    };
    await page.addInitScript((selectores) => {
      const w = window as unknown as { __corren: Record<string, string[]> };
      w.__corren = {};
      document.addEventListener("transitionrun", (e) => {
        for (const selector of selectores) {
          if (!(e.target as Element).matches(selector)) continue;
          const props = (w.__corren[selector] ??= []);
          const prop = e.propertyName.replace(/^background-size.*/, "background-size");
          if (!props.includes(prop)) props.push(prop);
        }
      });
    }, Object.keys(piezas));

    const corren: Record<string, string> = {};
    for (const ruta of ["/", subpagina]) {
      await page.goto(ruta);
      await recorrer(page);
      await esperarAnimaciones(page);
      const vistas = await page.evaluate(() => (window as unknown as { __corren: Record<string, string[]> }).__corren);
      for (const [selector, props] of Object.entries(vistas)) corren[selector] = props.sort().join(",");
    }
    expect(corren).toEqual(piezas);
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

  test("el hero está quieto salvo la charla, que termina en menos de 5 segundos", async ({ page }) => {
    await page.goto("/");
    const escena = page.locator("[data-escena]").first();
    await expect(escena).toHaveClass(/visto/);
    const { quienes, fin, respuesta, contador } = await page.evaluate(() => {
      const hero = document.querySelector("#titulo-hero")!.closest("section")!;
      const anims = document.getAnimations().filter((a) => {
        const el = (a.effect as KeyframeEffect).target;
        return el && hero.contains(el);
      });
      const llegada = (selector: string) => {
        const a = anims.find((x) => (x.effect as KeyframeEffect).target?.matches(selector));
        return a?.effect?.getTiming().delay;
      };
      return {
        quienes: [...new Set(anims.map((a) => (a.effect as KeyframeEffect).target!.closest(".chat-lista, .ficha") !== null))],
        fin: Math.max(...anims.map((a) => Number(a.effect!.getComputedTiming().endTime))),
        respuesta: llegada(".msg-bot"),
        contador: llegada(".digito"),
      };
    });
    // Nada fuera de la charla y la ficha se anima.
    expect(quienes).toEqual([true]);
    expect(fin).toBeGreaterThan(3000);
    expect(fin).toBeLessThanOrEqual(5000);
    // La respuesta y el 142 → 143 comparten el instante.
    expect(contador).toBe(respuesta);
    await expect(page.locator(".ficha .contador")).toHaveText("143");
  });

  test("en el celular la charla arranca con el 40 % y la respuesta espera a que se vea la ficha", async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto("/");
    const escena = page.locator("[data-escena]").first();
    await expect(page.locator("html")).toHaveClass(/mov-listo/);
    await page.waitForTimeout(400);
    await expect(escena).not.toHaveClass(/visto/);
    // Mientras espera, el teléfono y la ficha ya se ven.
    await expect(escena.locator("figure")).toHaveCSS("opacity", "1");
    const estado = (selector: string) =>
      escena.locator(selector).first().evaluate((el) => el.getAnimations().map((a) => a.playState));

    // Con el 40 % a la vista llega la consulta del cliente. La respuesta y el contador esperan a que se vea la ficha.
    await page.evaluate(() => window.scrollTo({ top: 120, behavior: "instant" }));
    await expect(escena).toHaveClass(/visto/);
    await expect(escena.locator(".msg-cliente").first()).toHaveCSS("opacity", "1");
    await expect(escena.locator(".ficha")).not.toHaveClass(/visto/);
    expect(await estado(".msg-bot")).toEqual(["paused"]);
    expect(await estado(".digito")).toEqual(["paused"]);
    expect(await estado(".marca")).toEqual(["paused"]);

    await page.evaluate(() => window.scrollTo({ top: 420, behavior: "instant" }));
    await expect(escena.locator(".ficha")).toHaveClass(/visto/);
    await esperarAnimacionesDe(escena);
    await expect(escena.locator(".msg-bot").first()).toHaveCSS("opacity", "1");
    // El recorte termina en la primera respuesta: no queda una burbuja cortada por la ficha.
    await expect(escena.locator(".msg:visible")).toHaveCount(2);
  });

  test("en una laptop baja la charla no se queda sin respuesta", async ({ page }) => {
    await page.setViewportSize({ width: 1366, height: 650 });
    await page.goto("/");
    // Sin bajar: la ficha todavía no se ve entera, pero la respuesta llega igual.
    await expect(page.locator(".ficha")).not.toHaveClass(/visto/);
    await expect(page.locator("[data-escena] .msg-bot").first()).toHaveCSS("opacity", "1");
  });

  test("el reporte se mide: la cifra cuenta hasta 143 y después pasa el resaltador", async ({ page }) => {
    await page.goto("/");
    const hoja = page.locator("figure[aria-labelledby=pie-reporte]");
    const cifra = hoja.locator("[data-contar]");
    await expect(page.locator("html")).toHaveClass(/mov-listo/);
    // Antes de contar no se ve el valor final: si no, pasaría de 143 a 0.
    await expect(cifra).toHaveCSS("opacity", "0");
    // Anota lo que muestra la cifra mientras cuenta y cuándo arranca cada pieza.
    await page.evaluate(() => {
      const w = window as unknown as { __conteo: number[]; __orden: string[] };
      w.__conteo = [];
      w.__orden = [];
      const el = document.querySelector("figure[aria-labelledby=pie-reporte]")!;
      new MutationObserver(() => {
        const capa = el.querySelector(".conteo-capa");
        if (capa) w.__conteo.push(Number(capa.textContent));
      }).observe(el, { subtree: true, childList: true, characterData: true });
      el.addEventListener("transitionstart", (e) => {
        const t = e.target as Element;
        w.__orden.push(t.matches("[data-barra]") ? "barra" : (t.textContent ?? "").trim());
      });
    });
    await hoja.evaluate((el) => el.scrollIntoView({ block: "center", behavior: "instant" }));
    await expect(hoja.locator("[data-mov]:not(.visto)")).toHaveCount(0);
    // Mientras cuenta, la capa que cuenta está justo encima del número final: al terminar no hay un salto.
    const salto = await cifra.evaluate((el) => {
      const capa = el.querySelector(".conteo-capa")!.getBoundingClientRect();
      const final = el.getBoundingClientRect();
      return [Math.abs(capa.top - final.top), Math.abs(capa.left - final.left), Math.abs(capa.height - final.height)];
    });
    for (const d of salto) expect(d).toBeLessThan(1);
    await esperarAnimacionesDe(hoja);

    const { conteo, orden } = await page.evaluate(() => {
      const w = window as unknown as { __conteo: number[]; __orden: string[] };
      return { conteo: w.__conteo, orden: w.__orden };
    });
    // Cuenta de menor a mayor, pasa por valores intermedios y termina justo en 143.
    expect(conteo.length).toBeGreaterThan(3);
    expect(conteo).toEqual([...conteo].sort((a, b) => a - b));
    expect(conteo[0]).toBeLessThan(143);
    expect(conteo.at(-1)).toBe(143);
    await expect(cifra).toHaveText("143");
    await expect(cifra).toHaveCSS("opacity", "1");
    await expect(page.locator(".conteo-capa")).toHaveCount(0);
    // En escritorio las tres partes entran juntas y los resaltadores esperan a la medición.
    expect(orden).toEqual([...Array(7).fill("barra"), "respondidas por el bot", "Cemento 50 kg"]);
  });

  test("en el celular cada parte del reporte espera a que se vea", async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto("/");
    await expect(page.locator("html")).toHaveClass(/mov-listo/);
    const parte = (nombre: string) => page.locator(`[data-mov="${nombre}"]`);
    // La parte queda apenas arriba del borde de abajo de la pantalla: las que siguen todavía no se ven.
    const asomar = (nombre: string) =>
      parte(nombre).evaluate((el) => {
        const abajo = el.getBoundingClientRect().bottom + window.scrollY;
        window.scrollTo({ top: abajo - window.innerHeight * 0.9, behavior: "instant" });
      });
    await asomar("cifra");
    await expect(parte("cifra")).toHaveClass(/visto/);
    await expect(parte("barras")).not.toHaveClass(/visto/);
    await asomar("barras");
    await expect(parte("barras")).toHaveClass(/visto/);
    await expect(parte("lista")).not.toHaveClass(/visto/);
    await asomar("lista");
    await expect(parte("lista")).toHaveClass(/visto/);
  });

  test("el precio no cuenta: aparece con su valor", async ({ page }) => {
    await page.goto("/");
    const precio = page.locator('#precio [data-mov="precio"]');
    await precio.scrollIntoViewIfNeeded();
    await expect(precio).toHaveText("USD 400");
    await expect(page.locator("#precio [data-contar]")).toHaveCount(0);
    await expect(page.locator(".conteo-capa")).toHaveCount(0);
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
    await expect(page.getByRole("heading", { level: 1 })).toHaveText("Servicios de automatización y software para pymes");
    // El link activo se actualiza porque el encabezado es el de la página nueva.
    await expect(
      page.getByRole("navigation", { name: "Principal" }).getByRole("link", { name: "Servicios", exact: true }),
    ).toHaveAttribute("aria-current", "page");
    await expect(page.locator("html")).toHaveClass(/mov-listo/);
    await expect(page.locator("html")).toHaveAttribute("data-mov", "pleno");

    // La firma de la fila y la de la subpágina llevan el mismo nombre de transición.
    const nombreFila = await page.locator("[data-mov=fila] .area-firma").first().evaluate((el) => getComputedStyle(el).viewTransitionName);
    expect(nombreFila).toBe("firma-consultas-por-whatsapp");

    // Anota qué anima el cruce de la página completa.
    await page.evaluate(() => {
      const w = window as unknown as { __cruce: string[] };
      w.__cruce = [];
      const mirar = () => {
        for (const a of document.getAnimations()) {
          const efecto = a.effect as KeyframeEffect | null;
          if (!/^::view-transition-(old|new)\(root\)$/.test(efecto?.pseudoElement ?? "")) continue;
          for (const cuadro of efecto!.getKeyframes()) {
            for (const prop of Object.keys(cuadro)) {
              if (!["offset", "computedOffset", "easing", "composite"].includes(prop) && !w.__cruce.includes(prop)) w.__cruce.push(prop);
            }
          }
        }
        requestAnimationFrame(mirar);
      };
      requestAnimationFrame(mirar);
    });
    await page.getByRole("link", { name: /Ver el servicio\s*: Bot de WhatsApp para consultas de precio y stock/ }).click();
    await expect(page).toHaveURL(/\/servicios\/consultas-por-whatsapp\/?$/);
    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
    const nombreGrande = await page
      .locator("main section")
      .first()
      .locator("[data-astro-transition-scope]")
      .first()
      .evaluate((el) => getComputedStyle(el).viewTransitionName);
    expect(nombreGrande).toBe("firma-consultas-por-whatsapp");

    // El cruce es solo opacidad: sin desenfoque de pantalla completa.
    await expect.poll(() => page.evaluate(() => (window as unknown as { __cruce: string[] }).__cruce)).toEqual(["opacity"]);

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
