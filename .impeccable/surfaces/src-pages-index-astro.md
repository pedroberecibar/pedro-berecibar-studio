---
version: 1
slug: "src-pages-index-astro"
primary_target: "src/pages/index.astro"
related_targets: []
---

# Surface brief: home (/)

**Scope:** la home de Pobit. **Mode:** persuade. **Audiencia:** dueño de comercio de Córdoba, celular y PC por igual. **Job:** decidir en minutos si agenda el diagnóstico de 20 min. **Prueba:** el bot funcionando (charla + reporte), precio "desde" publicado, garantía escrita, Pedro con nombre (foto pendiente). **Restricciones:** PRODUCT.md; sin métricas ni testimonios inventados; datos de demo rotulados "ejemplo"; casos fuera hasta T2.3.

**Open decisions:** foto de Pedro (lugar reservado), canal de agenda y WhatsApp reales (site.ts vacío), copy final en T2.2 con humanizer.

## Direction contract

THESIS: La página de chatbot que el rubro espera, ejecutada con la terminación de Mercado Pago y Tiendanube (elección canon de Pedro): clara, cercana, en voz rioplatense. Rechaza la versión de plantilla: tres tarjetas iguales con íconos, azul genérico, métricas infladas y celular decorativo sin datos reales.

OWN-WORLD: Fondo blanco y superficies "mostrador" #F3F5F1; verde Pobit profundo #0E5A47 como campo de marca (banda de cierre y botón primario), tinta #10201B, amarillo resaltador #FFD84D solo para marcar lo que el bot resolvió. Encode Sans Expanded 700/800 en títulos, Encode Sans en texto. Botones de píldora, radios 14–20 px, sombras cortas con desplazamiento. La charla usa burbujas propias (no capturas de WhatsApp).

STORY: El dueño ve en la primera pantalla una consulta real de precio y stock respondida sola y el reporte de la semana; entiende cómo se mide (criterio acordado, reporte del lunes), ve el precio desde y la garantía, conoce a Pedro y agenda el diagnóstico o escribe por WhatsApp.

FIRST VIEWPORT: Header con wordmark Pobit, 4 links y botón "Agendá el diagnóstico". A la izquierda (7/12) título de tres líneas (Encode Sans Expanded a 3.6rem no entra en dos en una columna de 7/12) "Tu WhatsApp responde precio y stock solo.", bajada de 2 líneas, dos botones (primario verde, secundario WhatsApp) y una línea de garantía. A la derecha (5/12) un celular con la charla que se reproduce una vez y, solapada abajo, la tarjeta "Reporte de la semana" con consultas atendidas y derivadas, rotulada "Ejemplo".

FORM: canon (la categoría jugada derecho, elegida por Pedro en la ronda de dirección); seed: 93972fafee807099; "Lo habitual" elegido en la página de decisión, vara de terminación: "Mercado Pago y Tiendanube".

FINISH: "unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance"

Firma: la charla del hero se reproduce una sola vez al entrar (mensaje del cliente, "escribiendo…", respuesta del bot, el contador del reporte sube en uno y la fila nueva se marca en amarillo). Con prefers-reduced-motion, todo aparece en su estado final.
