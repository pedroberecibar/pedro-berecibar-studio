# Plan de implementación por sprints

## Restricciones globales

- **Módulos puros:** `src/lib/` (lectura de GitHub, armado de JSON-LD y validaciones del formulario), sin componentes, DOM ni estado de UI.
- **Contenido:** los esquemas viven en `src/content.config.ts`. Cada campo nuevo va opcional dentro del esquema vigente, con un test que valide el contenido existente.
- **Accesibilidad:** axe sin violaciones a 360 y 1280 px. Nombres accesibles únicos.
- **Idioma y tono:** español rioplatense neutro, claro para un dueño de pyme no técnico. Las reglas de voz y la banlist están en el repo privado (`03-marca-y-copy`).
- **Confidencialidad:** `AGENTS.md`. La estrategia y los inventarios van al repo privado, nunca a este.
- **Valores de referencia:** `referencias.test` fija lo que no puede romperse sin aviso: los datos de contacto, los casos publicados y el JSON-LD.
- **Paralelismo:** como máximo 3 workers a la vez, y nunca dos tareas sobre el mismo módulo.

## Contratos

- `src/content.config.ts`: los esquemas de `casos` y `servicios`.
- `src/data/site.ts`: la marca, los datos de contacto, los links (WhatsApp, agenda, LinkedIn y GitHub) y el topic `portfolio`.

## Equipo y riesgo

| Riesgo | Implementa | Revisa |
|---|---|---|
| Alto (la integración con GitHub, el formulario, el envío de emails, el embudo y los esquemas) | Dev de lógica (Claude Sonnet high) | Revisor (Claude Opus high, por el plan Google Pro) |
| Bajo (solo UI, textos, docs e investigación) | Dev ágil (Antigravity, Gemini 4 Hydrogen, provisional) | CI + PM |
| Investigación y datos | QA y datos (Antigravity, Gemini 4 Carbon, provisional) | PM |

## Sprint 0: cimientos

**Objetivo:** dejar listo el framework, el sitio vacío con la CI completa y medir el costo de cada agente.

### T0.1 Instalar el framework de agentes (PM · riesgo bajo)

**Archivos:** `AGENTS.md`, `CLAUDE.md`, `README.md`, `.github/`, `orca.yaml`, `.worktreeinclude`, `docs/ERS.md`, `docs/plan-sprints.md` y la skill de git.

**Entregable:** el PR `chore: instalar el framework de agentes`, más la protección de `main` en GitHub.

**Demo al usuario:** el tablero en `http://127.0.0.1:4317` con este plan cargado.

### T0.2 Esqueleto Astro con la CI completa (Dev de lógica · riesgo bajo)

**Archivos:** `package.json`, `astro.config.mjs`, `src/`, `tests/`, `playwright.config.ts` y `eslint.config.js`.

**Entregable:** Astro con Tailwind y el adapter de Cloudflare, scripts `lint`, `check`, `test`, `build` y `test:e2e` (Playwright con axe a 360 y 1280 px), una página "en construcción" y los contratos vacíos (`content.config.ts` y `site.ts`).

**Aceptación (tests):** la CI en verde. Un test de axe sobre `/`, y un test unitario de ejemplo en `src/lib/`.

**Demo al usuario:** `npm run dev` muestra la página, y la CI del PR aparece en verde.

## Sprint 1: investigación y diagnóstico

**Objetivo:** saber contra quién competimos, qué tiene Pedro para mostrar y cómo lo ven hoy en LinkedIn y GitHub. Todo se entrega en el repo privado.

### T1.1 Investigación de competidores en automatización e IA (QA y datos · riesgo bajo)

**Entregable:** `investigacion/competidores-automatizacion.md` en el repo privado, sobre 3 grupos: freelancers de automatización e IA en LATAM, agencias chicas de chatbots y no-code, y estudios de software de Córdoba. De cada uno: oferta, nicho, precios visibles, pruebas de confianza, CTA, embudo y debilidades. Parte de `02-negocio/analisis-competitivo-local.md`, que ya existe, y se cierra con los huecos del mercado y de 2 a 3 ángulos posibles para diferenciarse.

**Aceptación:** al menos 15 competidores con su link y una conclusión accionable.

### T1.2 Inventario de proyectos del host local (Dev de lógica · riesgo bajo)

**Entregable:** `inventario/local.md` en el repo privado: cada proyecto de `D:\Pedro\Proyectos` y de los repos de GitHub, clasificado como **publicable**, **anonimizable** o **solo experiencia**, con el problema, la solución, el stack, el resultado y el potencial como caso.

**Aceptación:** cubre todos los proyectos y marca cualquier dato sensible que encuentre.

### T1.3 Inventario de proyectos de pc-trabajo (Dev de lógica · riesgo alto)

**Entregable:** `inventario/pc-trabajo.md`, con el mismo formato pero **solo con resúmenes anonimizados**. El worker corre en `pc-trabajo`, con acceso de solo lectura. Riesgo alto por la confidencialidad: el PM revisa cada línea antes de que Pedro la apruebe.

### T1.4 Diagnóstico de GitHub y de los repos públicos sensibles (QA y datos · riesgo bajo)

**Entregable:** `diagnostico/github.md`: el perfil, los repos fijados, los READMEs, la actividad y qué vería un cliente. Además, la revisión de solo lectura de los repos públicos con nombres de terceros, con una recomendación para cada uno (dejarlo, limpiarlo o pasarlo a privado). No cambia nada.

### T1.5 Diagnóstico de LinkedIn (PM · riesgo bajo)

**Entregable:** `diagnostico/linkedin.md`. El PM lee el perfil desde Chrome, con el permiso de Pedro y solo lectura, y lo compara con 5 a 10 perfiles de competidores de T1.1.

## Sprint 2: posicionamiento, oferta y contenido

**Objetivo:** decidir a quién le vendemos y qué, y tener todos los textos listos antes de construir.

### T2.1 Taller de posicionamiento (PM · riesgo bajo)

**Entregable:** una sesión con Pedro: el cliente principal, el nicho, 2 o 3 paquetes con su alcance y precio de entrada, y la promesa central. Se guarda en el repo privado y completa las marcas [S2] del ERS.

### T2.5 Investigación de referencias visuales (QA y datos · riesgo bajo)

**Entregable:** `diseno/referencias.md` en el repo privado, con capturas en `diseno/capturas/`. Parte de las dos referencias de Pedro, docker.com y stripe.com, y suma de 8 a 10 sitios del mismo estilo (B2B técnico, claro y premium). De cada uno: paleta, tipografía, grilla y ritmo, tratamiento del hero, ilustraciones o diagramas, la forma de mostrar el producto o los casos, las pruebas de confianza, el motion y los componentes que se repiten. Cierra con los patrones en común y con 3 direcciones de diseño posibles para Pedro.

### T2.6 Design system (PM · riesgo bajo)

**Entregable:** un taller con Pedro sobre T2.5, con variantes visuales para comparar y elegir. El resultado es `DESIGN.md` en este repo, con principios, tokens (color claro/oscuro, tipografía, espaciado, radios, sombras y motion), los componentes base y el uso de ilustraciones y diagramas, más su traducción a tokens `@theme` de Tailwind. Pedro lo aprueba antes de T3.1.

### T2.2 Textos del sitio (Dev ágil · riesgo bajo)

**Entregable:** `src/content/` con el copy de la home, los servicios, el sobre mí y el contacto, según la voz definida y la banlist. Se escribe con las skills `copywriting` y `copy-editing`, con `humanizer` como pasada final obligatoria; el contexto sale de `.agents/product-marketing.md`. Criterio de aceptación: la checklist "people-first" de Google y ninguna afirmación sin respaldo.

### T2.3 Casos de estudio anonimizados (Dev ágil · riesgo bajo)

**Entregable:** 3 casos en `src/content/casos/`, a partir del inventario y aprobados por Pedro uno por uno.

### T2.4 LinkedIn y GitHub vitrina (Dev ágil · riesgo bajo)

**Entregable:** los textos nuevos de LinkedIn (titular, Acerca de, experiencia y destacados) y un plan de publicaciones para 4 semanas; el README de perfil de GitHub, la plantilla de "repo vitrina" y la lista de repos para fijar y etiquetar con `portfolio`. Pedro los publica; los agentes no tocan sus cuentas.

## Sprint 3: sitio MVP

**Objetivo:** el sitio completo, que cumpla el ERS.

### T3.1 Diseño base y layout (Dev ágil · riesgo bajo)

**Entregable:** los tokens, la tipografía, el header, el footer y las primitivas, implementados según `DESIGN.md` (T2.6).

### T3.2 Home y servicios (Dev ágil · riesgo bajo)

**Entregable:** RF-01 y RF-02.

### T3.3 Casos, con la integración de GitHub (Dev de lógica · riesgo alto)

**Entregable:** RF-03 y RF-04: el loader de repos con el topic `portfolio`, el fallback si falla la API y las páginas `/casos/[slug]`.

**Aceptación (tests):** fixtures de la API, la API caída sin que se rompa la build, y un repo sin README que no se publica.

### T3.4 Contacto, calificación y embudo (Dev de lógica · riesgo alto)

**Entregable:** RF-06, RF-07 y RF-08: el formulario con validación y honeypot, el Worker `/api/contact` con el servicio de email, la confirmación al cliente y el link a la agenda.

### T3.6 Demo de chatbot de WhatsApp sobre la distribuidora ficticia (Dev de lógica · riesgo alto)

**Entregable:** en el repo público `consultora-demo-pedidos`, un bot que responde precio y stock y toma pedidos, con derivación a una persona y un reporte semanal. Es el caso demostrable del nicho de T1.1, con un video corto y su página en `/casos`.

### T3.5 SEO, analítica y QA del sprint (QA y datos · riesgo bajo)

**Entregable:** RNF-03 y RNF-06 (con las skills `seo-audit`, `schema` y `ai-seo`, más una auditoría única con `claude-seo` antes del lanzamiento), más un informe de QA con capturas a 360 y 1280 px en `docs/qa/`.

## Sprint 4: lanzamiento y operación del embudo

**Objetivo:** salir a buscar los primeros clientes.

### T4.1 Deploy y dominio (Dev de lógica · riesgo bajo)

**Entregable:** el sitio en Cloudflare Pages con el dominio definitivo, la analítica funcionando y una prueba del formulario de punta a punta.

### T4.2 Kit de ventas (Dev ágil · riesgo bajo)

**Entregable** en el repo privado: el guion del diagnóstico de 20 min, la plantilla de relevamiento de requerimientos, una propuesta tipo con alcance, precio y plazos, y los mensajes de seguimiento.

### T4.3 Prospección del nicho (QA y datos · riesgo bajo)

**Entregable:** una lista de 50 prospectos del nicho de S2, con un motivo concreto para contactar a cada uno y una secuencia de mensajes. Pedro es el que contacta.

### T4.4 Medición y retro (PM · riesgo bajo)

**Entregable:** un tablero de métricas del embudo y una revisión cada 2 semanas con Pedro.
