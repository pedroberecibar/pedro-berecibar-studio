---
name: Pobit
description: Automatización y software para pymes
colors:
  pobit-50: "#eef6f2"
  pobit-100: "#d6ebe1"
  pobit-200: "#a9d3c0"
  pobit-500: "#1f8a6c"
  pobit-700: "#0e5a47"
  pobit-800: "#0a4638"
  pobit-900: "#08362b"
  tinta: "#10201b"
  tinta-suave: "#3b4a44"
  mostrador: "#f3f5f1"
  linea: "#dde3dc"
  resaltador: "#ffd84d"
  alerta: "#b42318"
  blanco: "#ffffff"
typography:
  display:
    fontFamily: "Encode Sans Expanded, Encode Sans, ui-sans-serif, sans-serif"
    fontSize: "4rem"
    fontWeight: 800
    lineHeight: 1.04
    letterSpacing: "-0.03em"
  display-sub:
    fontFamily: "Encode Sans Expanded, Encode Sans, ui-sans-serif, sans-serif"
    fontSize: "3.25rem"
    fontWeight: 800
    lineHeight: 1.06
    letterSpacing: "-0.03em"
  h2-declaracion:
    fontFamily: "Encode Sans Expanded, Encode Sans, ui-sans-serif, sans-serif"
    fontSize: "3.5rem"
    fontWeight: 800
    lineHeight: 1.05
    letterSpacing: "-0.03em"
  h2-estandar:
    fontFamily: "Encode Sans Expanded, Encode Sans, ui-sans-serif, sans-serif"
    fontSize: "2.5rem"
    fontWeight: 800
    lineHeight: 1.1
    letterSpacing: "-0.025em"
  h2-compacto:
    fontFamily: "Encode Sans Expanded, Encode Sans, ui-sans-serif, sans-serif"
    fontSize: "2rem"
    fontWeight: 800
    lineHeight: 1.15
    letterSpacing: "-0.02em"
  title:
    fontFamily: "Encode Sans Expanded, Encode Sans, ui-sans-serif, sans-serif"
    fontSize: "1.25rem"
    fontWeight: 700
    lineHeight: 1.4
    letterSpacing: "-0.02em"
  cifra:
    fontFamily: "Encode Sans Expanded, Encode Sans, ui-sans-serif, sans-serif"
    fontSize: "5rem"
    fontWeight: 800
    lineHeight: 0.92
    letterSpacing: "-0.04em"
  bajada:
    fontFamily: "Encode Sans, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.25rem"
    fontWeight: 400
    lineHeight: 1.55
  cuerpo:
    fontFamily: "Encode Sans, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 400
    lineHeight: 1.6
  small:
    fontFamily: "Encode Sans, ui-sans-serif, system-ui, sans-serif"
    fontSize: "0.9375rem"
    fontWeight: 400
    lineHeight: 1.5
  label:
    fontFamily: "Encode Sans, ui-sans-serif, system-ui, sans-serif"
    fontSize: "0.75rem"
    fontWeight: 600
    lineHeight: 1.33
rounded:
  boton: "999px"
  tarjeta: "20px"
  chico: "12px"
spacing:
  gutter-mobile: "20px"
  gutter-desktop: "32px"
  section-declaracion-mobile: "64px"
  section-declaracion-desktop: "128px"
  section-estandar-mobile: "48px"
  section-estandar-desktop: "104px"
  section-compacta-mobile: "48px"
  section-compacta-desktop: "72px"
  container: "72rem"
  container-tarjeta: "56rem"
  container-angosto: "42rem"
components:
  button-primary:
    backgroundColor: "{colors.pobit-700}"
    textColor: "{colors.blanco}"
    rounded: "{rounded.boton}"
    padding: "0 28px"
    height: "3.25rem"
  button-primary-hover:
    backgroundColor: "{colors.pobit-800}"
  button-secondary:
    backgroundColor: "{colors.blanco}"
    textColor: "{colors.tinta}"
    rounded: "{rounded.boton}"
    padding: "0 28px"
    height: "3.25rem"
  button-header:
    backgroundColor: "{colors.pobit-700}"
    textColor: "{colors.blanco}"
    rounded: "{rounded.boton}"
    padding: "0 20px"
    height: "2.75rem"
  button-on-green:
    backgroundColor: "{colors.blanco}"
    textColor: "{colors.pobit-900}"
    rounded: "{rounded.boton}"
    padding: "0 28px"
    height: "3.25rem"
  card:
    backgroundColor: "{colors.blanco}"
    rounded: "{rounded.tarjeta}"
    padding: "32px"
  callout:
    backgroundColor: "{colors.pobit-50}"
    textColor: "{colors.pobit-900}"
    rounded: "{rounded.chico}"
    padding: "20px"
  chip-ejemplo:
    backgroundColor: "{colors.mostrador}"
    textColor: "{colors.tinta-suave}"
    rounded: "{rounded.boton}"
    padding: "4px 10px"
  step-number:
    backgroundColor: "{colors.pobit-100}"
    textColor: "{colors.pobit-900}"
    rounded: "{rounded.boton}"
    size: "2.75rem"
---

# Design System: Pobit

## Overview

**Creative North Star: "El mostrador que responde solo"**

Pobit juega la categoría derecho, como la espera el rubro (dirección canon, "Lo habitual", elegida por Pedro), y le pide la terminación de Mercado Pago y Tiendanube. Fondo blanco, superficies de mostrador gris verdoso, un verde profundo que hace de campo de marca y un solo color de acento, el amarillo resaltador, que aparece únicamente donde el bot dejó un resultado. La prueba está a la vista: una charla en un celular y un reporte con números, siempre rotulados "Ejemplo".

El tono es cercano y concreto. Títulos anchos y pesados en Encode Sans Expanded, texto en Encode Sans, botones de píldora y tarjetas blancas con sombra corta sobre fondo de mostrador. No hay ilustración ni fotografía de stock: lo visual es la interfaz del producto dibujada con los tokens del sistema.

Se rechaza la versión de plantilla: tres tarjetas iguales con íconos, azul genérico, métricas infladas y un celular decorativo sin datos.

**Key Characteristics:**
- Cinco superficies (blanco, mostrador, brote, noche y verde Pobit) que cambian de un bloque al siguiente, según la Regla de ritmo.
- Cada bloque tiene un protagonista: una sola pieza grande, que es la que se mueve.
- Un acento único (amarillo resaltador) con una regla de uso estricta.
- La interfaz del producto (charla, reporte, gráfico de barras) es la imagen del sitio.
- Todo dato de demostración lleva el rótulo "Ejemplo".
- Retícula de 12 columnas en escritorio con composiciones distintas por bloque; una columna en celular.

**Pendientes (no son parte del sistema todavía):**
- **Logotipo:** hoy es un wordmark provisorio, "Pobit" en Encode Sans Expanded 800 a 1.5rem con -0.03em y el punto en verde hoja. El logo está por diseñar.
- **Foto de Pedro:** hasta tener la foto real, el bloque de la persona va solo con texto, sin recuadro provisorio.
- **Componentes en transición:** la home ya usa las superficies, la escala y los bloques nuevos. `/servicios` y las subpáginas los adoptan en los PRs de la iteración 3; hasta entonces, algunas secciones conservan los tamaños y la línea de 1px anteriores.
- **Agenda:** `site.ts` todavía no tiene el link; hasta entonces el botón de agendar lleva a WhatsApp.
- **Copy final:** los textos se cierran en T2.2 (copywriting, copy-editing y humanizer).
- **North Star:** el nombre "El mostrador que responde solo" sale de la dirección elegida; Pedro todavía no lo confirmó.

## Colors

Paleta fría y terrosa: verdes de la misma familia, tinta casi negra con tinte verde y un amarillo de marcador como único contraste cálido.

### Primary
- **Verde Pobit** (#0e5a47): campo de marca. Botón primario, burbuja del bot, barras de "respondidas solas" y la banda de contacto.
- **Verde Pobit hondo** (#0a4638): hover del botón primario, texto de énfasis verde ("Sin costo y sin compromiso.").
- **Verde noche** (#08362b): superficie "noche" (la banda del método o del antes y después), fondo del pie y texto sobre el callout de garantía.
- **Verde hoja** (#1f8a6c): tildes, punto del wordmark, anillo de foco. Nunca como fondo grande.
- **Verdes claros** (#eef6f2, #d6ebe1, #a9d3c0): el #d6ebe1 es la superficie "brote". Además, callout de garantía, avatar, barras de "pasadas a una persona", riel y nodos del método, y texto sobre noche y verde.

### Tertiary
- **Resaltador** (#ffd84d): el marcador amarillo. Marca lo que el sistema hizo solo: lo que el bot resolvió, lo que su reporte destaca (la fila "Cemento 50 kg"), los precios que la planilla actualizó sola y el paso que el sistema cumplió sin intervención. Además, `::selection`.

### Neutral
- **Tinta** (#10201b): texto principal, bisel del celular.
- **Tinta suave** (#3b4a44): bajadas, texto de apoyo, links del menú en reposo.
- **Mostrador** (#f3f5f1): superficie neutra de bloque, burbuja del cliente, fondo de barras, chip "Ejemplo".
- **Línea** (#dde3dc): bordes de 1px, divisores de listas.
- **Alerta** (#b42318): reservado para errores de formulario; hoy no aparece en la home.

### Superficies
Un bloque a todo el ancho usa una de estas cinco. Brote, noche y verde son roles sobre colores que ya existen (`bg-brote`, `bg-noche`, `bg-verde`).

| Superficie | Valor | Texto principal | Texto secundario | Contraste del secundario |
|---|---|---|---|---|
| Blanco | #ffffff | tinta | tinta suave | 9,34 |
| Mostrador | #f3f5f1 | tinta | tinta suave | 8,51 |
| Brote (`pobit-100`) | #d6ebe1 | tinta | tinta suave | 7,48 |
| Noche (`pobit-900`) | #08362b | blanco | `pobit-200` | 8,12 |
| Verde Pobit (`pobit-700`) | #0e5a47 | blanco | `pobit-100` | 6,54 |

Un panel dentro de noche usa `pobit-800`. Sobre verde o noche el texto secundario se tiñe de verde claro, nunca es gris. El verde hoja sobre noche da 3,12: sirve para íconos, no para texto.

### Named Rules
**The Resaltador Rule.** El amarillo marca lo que el sistema hizo solo y nada más: nunca en botones, títulos ni decoración. No hay superficies amarillas, ni siquiera puntuales. Si un elemento amarillo no es algo que el sistema respondió, actualizó o descontó sin que nadie lo hiciera a mano, está mal. En las firmas lo pinta el componente `Marca`; no se escribe a mano. Sobre una burbuja verde (`sobreOscuro`) el texto es tinta sobre una pastilla `pobit-100` que el marcador va tapando, así se lee en todo el barrido.

**The Two Fields Rule.** Una página lleva como mucho dos campos de color fuertes: uno noche (el método, o el antes y después) y uno verde Pobit (el cierre), nunca contiguos. El pie queda aparte. En el resto, el verde vive en botones, burbujas y datos.

**La Regla de ritmo.** Dos bloques contiguos nunca comparten fondo, y tampoco repiten composición. Cada bloque tiene un protagonista. El cambio de superficie separa los bloques: no hace falta una línea de 1px.

## Typography

**Display Font:** Encode Sans Expanded (700, 800), con Encode Sans de respaldo. Ancha y pesada, le da voz propia a los títulos sin salir de lo habitual.
**Body Font:** Encode Sans variable (100–900), con ui-sans-serif y system-ui de respaldo. Ambas autoalojadas en `public/fonts`.

### Hierarchy
Los tamaños crecen de forma fluida entre 390 y 1440 px. Los roles con nombre en código son `@utility` de `src/styles/global.css`.

| Rol | Utilidad | 390 | 1440 | Uso |
|---|---|---|---|---|
| Display | `display` | 2.5rem | 4rem | El h1 de la home, hasta 16ch |
| Display de subpágina | `display-sub` | 2.25rem | 3.25rem | El h1 de cada servicio |
| h2 declaración | `h2-declaracion` | 2.25rem | 3.5rem | Las bandas (método y cierre), donde el título es la pieza |
| h2 estándar | `h2-estandar` | 1.875rem | 2.5rem | El resto de los bloques |
| h2 compacto | `h2-compacto` | 1.625rem | 2rem | Junto a un protagonista grande (precio, preguntas) |
| Cifra | `cifra` | 3.5rem | 5rem | El "143" del reporte y el precio "desde" |
| Title | | 1.25rem | 1.5rem | Pasos y nombre del paquete (700) |
| Bajada | `bajada` | 1.125rem | 1.25rem | Debajo de un título, hasta 52ch |
| Cuerpo | `cuerpo` | 1.0625rem | 1.125rem | La base de `body`, 38–62ch |
| Chico | | 0.9375rem | 0.9375rem | Menú, notas y filas del reporte. Es el piso del texto corrido |
| Label | | 0.75rem | 0.75rem | Solo la hora, "Ejemplo" y los días |

### Named Rules
**The Balanced Title Rule.** Todo h1–h3 usa la familia display, `text-wrap: balance` e interletrado negativo (-0.02em como base). Los títulos van sin punto final. Todo párrafo usa `text-wrap: pretty`.

**The Tabular Count Rule.** Los números que cambian o se comparan (contador, consultas, hora) usan `.tabular` (tabular-nums).

## Layout

- **Contenedor:** 72rem centrado, con 20px de margen en celular y 32px desde md.
- **Anchos internos:** la tarjeta de precio, 56rem centrada, y la de la oferta de una subpágina, 64rem. Preguntas, una columna angosta de 42rem centrada.
- **Aire de sección** (celular → escritorio), según el peso del bloque: declaración 64 → 128px, estándar 48 → 104px, compacto 48 → 72px. En el celular el aire es más corto porque el cambio de superficie ya separa los bloques.
- **Retícula:** 12 columnas desde lg (1024px). La partición cambia de bloque a bloque (7/5 en el hero, el reporte a las 12, columna centrada en precio y preguntas): repetir 5/7 en toda la página es una plantilla.
- **Breakpoints:** los de Tailwind: sm 640px, md 768px, lg 1024px. El menú de links aparece recién en lg; antes queda solo el wordmark y el botón.
- **Header:** fijo arriba, 64px (72px desde md), blanco al 95% con desenfoque y línea inferior. `scroll-padding-top: 5rem`.
- **Densidad:** aire generoso entre bloques (48px del título al contenido), listas compactas con divisores de 1px.

### El orden de la home
Hero (blanco), reporte (mostrador), método con los otros servicios al pie (noche), precio (blanco), preguntas (brote), persona y contacto (verde Pobit) y pie (noche). `tests/e2e/home.spec.ts` vigila el orden y que ningún par contiguo comparta fondo.

## Elevation & Depth

Profundidad corta y ambiental, teñida con la tinta (rgb 16 32 27). Las superficies suben del mostrador al blanco; la sombra solo acompaña a lo que es "objeto del producto".

**Shadow Vocabulary:**
- **Tarjeta** (`0 1px 2px rgb(16 32 27 / 0.06), 0 8px 24px -8px rgb(16 32 27 / 0.14)`): tarjeta de precio, figura del reporte, botón primario del hero.
- **Flotante** (`0 2px 4px rgb(16 32 27 / 0.08), 0 18px 40px -12px rgb(16 32 27 / 0.28)`): el celular y la tarjeta de reporte solapada del hero.

**The Two Shadows Rule.** No hay una tercera sombra. Lo plano se separa con el cambio de superficie; la línea de 1px queda para divisores y bordes dentro de un bloque.

## Shapes

- **Píldora** (999px): todos los botones, chips y números de paso.
- **Tarjeta** (20px): tarjetas, figura del reporte, marco de foto. La tarjeta solapada del hero usa 1.25rem (el mismo valor).
- **Chico** (12px): recuadro de garantía. Las barras del gráfico usan 8px y las marcas de resaltado 6px.
- **Celular:** bisel de 2.4rem con pantalla interior de 1.95rem (radio concéntrico con 0.625rem de bisel).
- **Burbujas:** 1.1rem con la esquina del lado del hablante cerrada a 0.35rem.
- **Bordes:** 1px en línea (#dde3dc); el botón secundario usa tinta al 15%.

## Components

### Buttons
Píldoras firmes, nunca fantasmas sobre blanco.
- **Primario:** verde Pobit, texto blanco 600 a 1.05rem, alto mínimo 3.25rem, 28px de lado. Hover a verde hondo. En el hero lleva sombra de tarjeta.
- **Header:** el mismo primario a 2.75rem de alto, 20px de lado y 0.9375rem.
- **Secundario (WhatsApp):** blanco con borde de tinta al 15% que pasa al 40% en hover, ícono de globo en verde hoja. Se muestra solo cuando hay número cargado.
- **Sobre verde:** blanco con texto verde noche, hover a #eef6f2; el secundario sobre verde es borde blanco al 50%.
- **Foco:** anillo de 3px en verde hoja con 3px de separación, global.

### Cards
Blancas, borde de línea, radio de tarjeta, sombra de tarjeta, 24–40px de relleno.

### Callout
Fondo verde claro (#eef6f2), radio chico, 20px, texto verde noche. Hoy lo usa la garantía.

### Chips
"Ejemplo": píldora mostrador con borde de línea, label 600 en tinta suave. Va en todo dato de demostración.

### Navigation
Links 500 a 0.9375rem en tinta suave, hover a tinta, separados 32px. Ancla a secciones de la misma página.

### Fila de servicio
Lista con divisores de 1px y sin tarjetas (`IndiceServicios`). Cada fila es un solo link y muestra el nombre del servicio en display 700 (1.5rem, 1.75rem desde md), la bajada (`resultado`) en tinta, el apoyo (`problema`, sin comillas) en tinta suave, en `/servicios` una línea de plazo y precio en 600 (`datos`), la firma mini y "Ver el servicio" en verde Pobit 600 con flecha que se corre 4px en hover. 7/5 desde md; en celular se apila (texto, firma, link) con 2rem de relleno vertical, así que el objetivo táctil ocupa todo el ancho. Hover: fondo de tinta al 3%. Se excluyen ids con `excluir` (el bot en la home, el servicio actual en su subpágina). Con `titulo` abre con un h2 y sube un borde superior; sin `titulo` se rotula "Servicios" y sigue a un hero.

La prop `variante` cambia la densidad. `lista` (por defecto) es la de arriba. `compacta` usa título h2 compacto y filas bajas, con texto, firma y link en una sola línea desde lg: es el cierre de una subpágina. `en-banda` es la misma fila sin fondo ni márgenes propios, con h3 y colores para noche. En las dos últimas, al pasar el puntero la firma mini repite el barrido de su marca.

### Lists
Listas con divisores de 1px en línea. "Incluye" con tilde verde hoja; "No incluye" con guión en tinta suave al 70%. Preguntas en `<details>` con un "+" que gira 45° (300ms).

### Signature: la charla en el celular
Bisel tinta con barra de estado (hora, isla, señal, batería), cabecera de contacto con avatar de iniciales y chip "Ejemplo". Cliente a la izquierda en mostrador; bot a la derecha en verde Pobit con texto blanco y la hora con el desenlace ("respondió el bot", "pedido anotado y pasado a Carlos"). En el hero sale de una placa brote de radio 2rem, que en escritorio se va por el borde derecho y en celular ocupa todo el ancho y corta el teléfono. Se reproduce una vez, en menos de 5 segundos: cada burbuja nace desde la esquina de quien habla (escala 0,92) y "escribiendo…" dura según el largo de la respuesta. El texto, el celular y la ficha están quietos. Arranca con el 40% de la pieza visible, y debajo de 1024px la respuesta espera a que también se vea la ficha. Debajo de 640px se ve solo la primera consulta. Curva `--ease-charla`. Con `prefers-reduced-motion` la secuencia se mantiene, solo con opacidad.

### Signature: la ficha del hero
Tarjeta de una fila, solapada al pie del celular: "Esta semana", la cifra en display 800 a 1.5rem, "respondidas por el bot" con el resaltador y el chip "Ejemplo". Donde no entra en una fila (celular, y 1024–1279px) la cifra baja a un segundo renglón. El 142 rueda a 143 (`--duration-media`, `--ease-suave`) en el instante en que llega la primera respuesta, y después pasa el resaltador. El texto real es siempre 143.

### Signature: el reporte
Tarjeta con título display 700, rótulo de ejemplo, filas dt/dd con divisores y números tabulares. En la versión grande, barras apiladas de 7 días (verde Pobit = respondidas por el bot, verde claro = derivadas a una persona) sobre fondo mostrador.

### Signature: la planilla
Tarjeta con título display 700 ("Lista de precios, 07:00") y chip "Ejemplo". Dos columnas: "Lista del proveedor" a la izquierda y "Tu lista" a la derecha, con filas de 5rem alineadas, divisores de 1px y precios tabulares. Las celdas que cambiaron se pintan con el resaltador y llevan debajo el rótulo "actualizado solo, 07:00" en label. En la versión grande el marcador se pasa de izquierda a derecha celda por celda y el rótulo aparece después; con `prefers-reduced-motion` el rótulo solo se funde.

### Signature: la pantalla
Ventana de aplicación sin marca, con barra mostrador, título "Pedidos" y chip "Ejemplo". Arriba, la lista de pedidos con número tabular y estado en texto (el pedido abierto va sobre fondo verde claro); abajo, la ficha abierta con cliente, artículos y un historial con hora. El paso que el sistema cumplió solo ("Stock descontado solo") es lo único amarillo. El historial entra en secuencia una vez; en la versión mini solo se pinta la marca.

### Firmas: tamaños
Las tres firmas (celular, planilla, pantalla) comparten la prop `tamano`. **Grande** (máx. 25–26rem) va en el hero de cada subpágina y tiene su escena animada, que arranca cuando la transición de página terminó. **Mini** (máx. 17rem) va en la fila de servicio: no tiene escena, solo se pinta su marca amarilla cuando la fila entra; lleva `aria-hidden` y su texto equivalente es el de la fila. Las dos llevan el chip "Ejemplo" y están dibujadas con HTML, SVG y tokens, sin imágenes.

### La banda del método
Bloque noche a todo el ancho, con h2 declaración en blanco. Los cuatro pasos van unidos por un riel (horizontal en escritorio, vertical en celular) con nodos de 2.75rem, y el riel completo es el protagonista: no hay números gigantes. Cada paso lleva título, un texto corto y lo que el dueño recibe ("Recibís: …"), con tilde; en escritorio esas filas se alinean entre columnas. Al pie, separado por una línea `pobit-800`, va el índice de servicios "en banda" (prop `otrosServicios` de `ComoFunciona`), con la firma mini sobre una placa blanca. El foco se marca en `pobit-200`.

### El reporte protagonista
La hoja del signature a las 12 columnas sobre mostrador: la cifra a la izquierda, las barras al centro y "Lo más consultado" a la derecha. "Ejemplo con datos inventados" va dentro de la misma figura que la cifra. Sin fila de cifras de apoyo. El título va centrado arriba, en h2 estándar. Los totales se calculan de los mismos días que dibujan las barras. En celular se apila: cifra, barras y lista.

### La tarjeta de precio
Una tarjeta destacada de 56rem con borde completo `pobit-200` y sombra flotante. El número va en `cifra` y la moneda a 2rem; la garantía va en un recuadro brote, y "No incluye" visible y más chico.

### La persona con el contacto
Bloque verde Pobit de cierre (`Contacto` con `conPersona`): foto real 4:5 a la izquierda (4:3 en celular) y, a la derecha, el título, dos líneas de bio y los botones. La foto aparece sola cuando existe `src/assets/pedro.*`, sin metadatos EXIF. Sin foto, el título va arriba y debajo la persona en 5/12 y el contacto en 7/12, sin recuadro provisorio.

### La subpágina de un servicio
Cinco bloques: la promesa con su firma, el antes y después sobre noche, la tarjeta de la oferta sobre mostrador, las preguntas sobre brote y el cierre.

La tarjeta de la oferta lleva a la izquierda qué incluye, qué no y para quién es. A la derecha, un panel brote con plazo, precio, el botón y la garantía (solo si el precio está publicado); en celular el panel va primero. Abajo, a todo el ancho, cómo se mide el resultado y el soporte. Se mueve como la tarjeta de precio. Las preguntas usan `Acordeon`, igual que la home. El cierre son los otros dos servicios en filas compactas y después `Contacto` con `conPersona`.

## Motion

El movimiento es un pedido explícito de Pedro: que el sitio se sienta fluido y profesional. Cada movimiento explica un estado, una relación o un cambio del contenido que lo lleva, y ninguno se repite igual en todo el sitio. Los títulos quedan quietos: se mueve la pieza protagonista de cada bloque. Preguntas no tiene aparición, solo su acordeón; el descanso también es variedad.

### Tokens
Están en `@theme static` de `src/styles/global.css`.

| Material | Curva | Duración | Dónde |
|---|---|---|---|
| Llegada | `--ease-salida` | `--duration-larga` 550ms | Filas, "después" |
| Charla | `--ease-charla` `cubic-bezier(0.2, 0.9, 0.3, 1)` | `--duration-charla` 220ms | Burbujas. Las pausas largas van entre mensaje y mensaje |
| Medición | `--ease-medicion` `cubic-bezier(0.22, 1, 0.36, 1)` | `--duration-medicion` 900ms | Barras. El conteo dura 1200ms |
| Profundidad | `--ease-salida` | `--duration-profundidad` 700ms | La tarjeta de precio, de plana a flotante |
| Dibujo | `--ease-morph` `cubic-bezier(0.65, 0, 0.35, 1)` | `--duration-dibujo` 520ms | Tildes y líneas |
| Barrido | `--ease-morph` | `--duration-barrido` 700ms | Resaltador |
| Escena | `--ease-salida` | `--duration-escena` 900ms | Banda de cierre |
| Cruce de páginas | `--ease-salida` | `--duration-cruce` 280ms | Solo opacidad |

- **Generales:** `--duration-corta` 150ms (feedback y salidas) y `--duration-media` 350ms (estado, capa). `--ease-entrada` para lo que se va; `--ease-suave` y `--ease-cierre` para capas que se abren y cierran a la vista. Sin rebote ni elástico.
- **Espaciales:** `--distancia-corta` 6px, `--distancia-media` 16px, `--distancia-larga` 32px, `--desenfoque-suave` 4px, `--escala-desde` 0.92. Todo desplazamiento, escala o desenfoque sale de acá, para que el modo reducido funcione sin escribir otra versión.
- Lo que se cierra es más rápido que lo que se abre: el menú abre en 420ms y cierra en 220ms; el acordeón, 350 y 200ms.
- Como máximo 3 animaciones a la vez por pantalla. Un solo movimiento atado al scroll en todo el sitio: el riel del método, en celular.

### Una aparición por tipo de contenido
Cada una ocurre una sola vez. El disparo depende de la pieza: por defecto, con el 10% visible; las piezas grandes llevan `data-umbral="0.4"` y arrancan con el 40%.
- **El reporte:** cifra, barras y lista tienen cada una su disparo, con el 40% visible: en escritorio entran juntas y en celular, una por una. La cifra cuenta hasta 143 (1200ms) mientras las barras crecen desde la base con `scaleY`, cada 60ms; después el resaltador marca "respondidas por el bot" y, por último, "Cemento 50 kg". `--m` dice cuándo le toca a cada marca.
- **Tildes de "Qué incluye":** se dibujan con `stroke-dashoffset`, uno tras otro (130ms).
- **Filas del índice de servicios:** entran desde la izquierda, escalonadas. El divisor no se mueve. Las filas bajas (`compacta` y `en-banda`) recorren 16px, con 90ms entre una y otra; las altas, 32px y 110ms.
- **Riel del método:** cada nodo pasa de anillo a relleno (el número, a 1.25rem, cambia de color de una vez cuando el fondo cruza la mitad, así siempre se lee) y su línea se llena hacia el paso siguiente (`background-size`). El texto está quieto y a la vista. Los pasos van en cola, de a uno cada 480ms (`data-cola`), siempre desde el primero: el nodo se empieza a llenar cuando su línea está por llegar. En celular el riel va atado al scroll (`animation-timeline: view()`): se llena hasta el 60% del alto de la pantalla y vuelve atrás al subir. Con movimiento reducido, o sin `animation-timeline`, se llena por tiempo al llegar a cada paso.
- **Precio:** no cuenta. El conteo (`data-contar`) se permite solo en mediciones.
- **Tarjeta de precio:** pasa de plana a flotante: sube 16px y su sombra aparece en opacidad (700ms). Después se dibujan sus tildes. Está a la vista desde el principio.
- **Banda de cierre:** el verde se abre con `clip-path` desde adentro hasta el ancho completo.
- **Foto del cierre:** una cortina sube de abajo hacia arriba (900ms, `--ease-morph`). Con movimiento reducido es un fundido.
- **Antes y después:** cuando el 65% del bloque está a la vista, el panel "Después" se descubre con `clip-path` (900ms, `--ease-morph`, con 300ms de espera): de izquierda a derecha, o de arriba hacia abajo con los paneles apilados. Después pasa el resaltador. Con movimiento reducido es un fundido.
- **Firmas y la charla del hero:** son escenas con su propia secuencia y arrancan cuando ya se ven. El resaltador amarillo se pasa de izquierda a derecha y marca solo "lo que el sistema hizo solo".

### Entre páginas
View Transitions de Astro (`ClientRouter`). El contenido se funde solo con opacidad en 280ms; lo que sale y lo que entra comparten duración y curva. El encabezado es un grupo aparte (`transition:name="encabezado"`) y no se mueve. La firma de la fila del índice y la firma grande de la subpágina comparten `transition:name="firma-<id>"` y se transforman una en la otra en 600ms con `--ease-morph` (el nombre va en una caja del ancho de la tarjeta; la imagen nueva entra encima en 150ms y la vieja sale después). Viaja solo la firma elegida (`firmaDelCruce`): las demás quedan sin nombre y van con el fundido. El encabezado nuevo llega como estaba el anterior (compacto o no) y recién después pasa a lo que pide el scroll.

### Estados
- **Botones:** hover con sombra flotante que crece en un pseudo-elemento (el botón no se mueve de debajo del puntero); al apretar se hunde a 0.975. La sombra, solo con `(hover: hover)`.
- **Filas de servicio:** el fondo se tiñe, el texto se corre 6px y la flecha avanza 4px. La fila, que es el blanco del puntero, queda quieta.
- **Links de navegación:** una línea se dibuja bajo el link en hover.
- **Foco:** el anillo de 3px aparece desde el borde del elemento en 150ms.
- **Encabezado:** al bajar se compacta con `transform` en pseudo-elementos, así que la caja de layout no cambia y la página no se corre.
- **Menú del celular:** se revela con `clip-path` y 12px de caída, sus links entran escalonados (60ms) y el ícono gira de tres rayas a cruz.
- **Acordeón:** altura fluida con `interpolate-size` y `::details-content`; es el único movimiento de layout. Sin soporte, abre y cierra de golpe.

### Movimiento reducido
Menos y más suave, no apagado. El mismo CSS corre en los dos modos: con `prefers-reduced-motion: reduce` los tokens espaciales valen 0 (las escalas, 1) y las duraciones generales bajan a 250 y 300ms. `<html data-mov="pleno|quieto">` dice en qué modo está la página y cambia si la preferencia cambia con la página abierta.
- **Se queda:** los fundidos, el cruce entre páginas, el llenado de barras y de la línea de los pasos, el resaltador, el trazo de los tildes, los cambios de color y fondo, la sombra del botón y la charla del hero en secuencia (los puntos de "escribiendo" laten en opacidad).
- **Se va:** traslaciones, escalas, desenfoques, scroll atado, barridos con `clip-path` (pasan a fundido), la compactación del encabezado, la caída del menú y el giro de su ícono, la altura del acordeón (abre de golpe y el contenido se funde en 150ms), el morph de la firma, el conteo (aparece el valor final) y el scroll suave. El botón apretado se oscurece en lugar de hundirse. El menú se cierra de golpe.
- **Lista blanca:** solo se animan `opacity`, `background-size`, `color`, `background-color`, `stroke-dashoffset` y el `scaleY` de `[data-barra]`. Lo vigila `tests/e2e/movimiento-reducido.spec.ts`.
- Lo que no se reduce con tokens va dentro de `@media (prefers-reduced-motion: no-preference)`, con su fundido en `reduce`.

### Reglas
- **Mejora progresiva:** sin JS el contenido está a la vista. La clase `mov-listo` (que agrega un script de `Base.astro`) es la única que lo oculta antes de su aparición, y se saca sola si el script de movimiento no carga en 3 segundos.
- El `transition` propio de un componente le gana al global y la pieza aparece de golpe sin que se note en el estado final. Un e2e exige que cada pieza anime lo suyo.
- Sin librerías: CSS y un script chico (`src/components/Movimiento.astro`, con cálculos puros en `src/lib/movimiento.ts`).

## Do's and Don'ts

### Do:
- **Do** usar el amarillo resaltador (#ffd84d) solo sobre lo que el sistema hizo solo.
- **Do** rotular "Ejemplo" todo dato, comercio o precio de demostración.
- **Do** cambiar de superficie en cada bloque y darle a cada uno un solo protagonista (Regla de ritmo).
- **Do** usar píldoras (999px) para toda acción y radio de 20px para tarjetas.
- **Do** dibujar los íconos como SVG de trazo 1.8 con puntas redondeadas, en verde hoja (#1f8a6c).
- **Do** mostrar el botón de WhatsApp solo cuando existe el número; si falta, texto plano.
- **Do** tratar `prefers-reduced-motion` como "menos y más suave": fundidos, barras, trazos y resaltador, sin desplazar nada.
- **Do** darle a cada tipo de contenido su propia aparición, una sola vez, y sacar toda distancia, escala y desenfoque de los tokens.

### Don't:
- **Don't** repetir el mismo fade-up en todas las secciones, ni usar rebote o elástico.
- **Don't** animar los títulos: se mueve la pieza protagonista del bloque.
- **Don't** usar parallax, bucles ambientales ni numerales gigantes para los pasos.
- **Don't** usar el amarillo en botones, títulos, fondos ni decoración.
- **Don't** armar filas de tres tarjetas iguales con íconos, ni usar azul genérico.
- **Don't** publicar métricas, testimonios o logos de clientes que no existan.
- **Don't** usar capturas de WhatsApp ni su marca: la charla se dibuja con burbujas propias.
- **Don't** agregar una tercera sombra ni sombras duras desplazadas.
- **Don't** poner textos chiquitos en mayúsculas sobre los títulos (kickers/eyebrows).
- **Don't** pasar de dos campos fuertes por página (uno noche y uno verde Pobit), ni ponerlos contiguos.
- **Don't** usar texto gris sobre verde o noche.
