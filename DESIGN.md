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
  tinta-suave: "#44544e"
  mostrador: "#f3f5f1"
  linea: "#dde3dc"
  resaltador: "#ffd84d"
  alerta: "#b42318"
  blanco: "#ffffff"
typography:
  display:
    fontFamily: "Encode Sans Expanded, Encode Sans, ui-sans-serif, sans-serif"
    fontSize: "3.6rem"
    fontWeight: 800
    lineHeight: 1.04
    letterSpacing: "-0.02em"
  headline:
    fontFamily: "Encode Sans Expanded, Encode Sans, ui-sans-serif, sans-serif"
    fontSize: "2.6rem"
    fontWeight: 800
    lineHeight: 1.25
    letterSpacing: "-0.02em"
  title:
    fontFamily: "Encode Sans Expanded, Encode Sans, ui-sans-serif, sans-serif"
    fontSize: "1.25rem"
    fontWeight: 700
    lineHeight: 1.4
    letterSpacing: "-0.02em"
  figure:
    fontFamily: "Encode Sans Expanded, Encode Sans, ui-sans-serif, sans-serif"
    fontSize: "3rem"
    fontWeight: 800
    lineHeight: 1
    letterSpacing: "-0.03em"
  body-lg:
    fontFamily: "Encode Sans, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 400
    lineHeight: 1.625
  body:
    fontFamily: "Encode Sans, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.625
  small:
    fontFamily: "Encode Sans, ui-sans-serif, system-ui, sans-serif"
    fontSize: "0.95rem"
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
  section-mobile: "80px"
  section-desktop: "112px"
  container: "72rem"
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
    backgroundColor: "{colors.pobit-700}"
    textColor: "{colors.blanco}"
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
- Alternancia de secciones blanco / mostrador separadas por una línea de 1px, cierre en banda verde y pie verde oscuro.
- Un acento único (amarillo resaltador) con una regla de uso estricta.
- La interfaz del producto (charla, reporte, gráfico de barras) es la imagen del sitio.
- Todo dato de demostración lleva el rótulo "Ejemplo".
- Retícula de 12 columnas partida 5/7 o 7/5 en escritorio; una columna en celular.

**Pendientes (no son parte del sistema todavía):**
- **Logotipo:** hoy es un wordmark provisorio, "Pobit" en Encode Sans Expanded 800 a 1.5rem con -0.03em y el punto en verde hoja. El logo está por diseñar.
- **Foto de Pedro:** el lugar en Sobre mí es un recuadro punteado provisorio (13rem, borde verde claro); se reemplaza por la foto real y el recuadro no se reutiliza.
- **WhatsApp y agenda:** `site.ts` todavía no tiene los links; hasta entonces la banda de contacto muestra texto plano y el botón secundario no aparece.
- **Copy final:** los textos se cierran en T2.2 (copywriting, copy-editing y humanizer).
- **North Star:** el nombre "El mostrador que responde solo" sale de la dirección elegida; Pedro todavía no lo confirmó.

## Colors

Paleta fría y terrosa: verdes de la misma familia, tinta casi negra con tinte verde y un amarillo de marcador como único contraste cálido.

### Primary
- **Verde Pobit** (#0e5a47): campo de marca. Botón primario, burbuja del bot, número de paso, barras de "respondidas solas" y la banda de contacto.
- **Verde Pobit hondo** (#0a4638): hover del botón primario, texto de énfasis verde ("Sin costo y sin compromiso.").
- **Verde noche** (#08362b): fondo del pie y texto sobre el callout de garantía.
- **Verde hoja** (#1f8a6c): tildes, punto del wordmark, anillo de foco. Nunca como fondo grande.
- **Verdes claros** (#eef6f2, #d6ebe1, #a9d3c0): callout de garantía, avatar, barras de "pasadas a una persona", conectores entre pasos y texto sobre la banda verde.

### Tertiary
- **Resaltador** (#ffd84d): el marcador amarillo. Marca lo que el sistema hizo solo: lo que el bot resolvió, lo que su reporte destaca (la fila "Cemento 50 kg"), los precios que la planilla actualizó sola y el paso que el sistema cumplió sin intervención. Además, `::selection`.

### Neutral
- **Tinta** (#10201b): texto principal, bisel del celular.
- **Tinta suave** (#44544e): bajadas, texto de apoyo, links del menú en reposo.
- **Mostrador** (#f3f5f1): fondo de secciones alternas, burbuja del cliente, fondo de barras, chip "Ejemplo".
- **Línea** (#dde3dc): bordes de 1px, divisores de listas, separación entre secciones.
- **Alerta** (#b42318): reservado para errores de formulario; hoy no aparece en la home.

### Named Rules
**The Resaltador Rule.** El amarillo marca lo que el sistema hizo solo y nada más: nunca en botones, títulos, fondos de sección ni decoración. Si un elemento amarillo no es algo que el sistema respondió, actualizó o descontó sin que nadie lo hiciera a mano, está mal. En las firmas lo pinta el componente `Marca`; no se escribe a mano.

**The One Green Field Rule.** El verde Pobit cubre superficies grandes una sola vez por página: la banda de cierre. En el resto vive en botones, burbujas y datos.

## Typography

**Display Font:** Encode Sans Expanded (700, 800), con Encode Sans de respaldo. Ancha y pesada, le da voz propia a los títulos sin salir de lo habitual.
**Body Font:** Encode Sans variable (100–900), con ui-sans-serif y system-ui de respaldo. Ambas autoalojadas en `public/fonts`.

### Hierarchy
- **Display** (800, 2.35rem en celular, 3rem desde sm, 3.6rem desde lg, interlineado 1.04, -0.02em, máx. 16ch): solo el título del hero. Ocupa tres líneas en la columna de 7/12.
- **Headline** (800, 1.875rem → 2.6rem desde md, interlineado 1.25, -0.02em, 16–22ch): títulos de sección. La banda de contacto sube a 3rem.
- **Title** (700, 1.25–1.5rem): pasos, nombre del paquete. Los subtítulos chicos de tarjeta usan display 700 a 1rem–1.125rem.
- **Figure** (display 800, 3rem, -0.03em): el precio "desde".
- **Body large** (400, 1.125rem, 1.625, 46–60ch, tinta suave): bajadas.
- **Body** (400, 1rem, 1.625, 38–62ch): texto de pasos y respuestas.
- **Small** (0.95rem): menú, garantía, filas del reporte, botón del header.
- **Label** (600, 0.75rem): hora de los mensajes, rótulos "Ejemplo", días del gráfico.

### Named Rules
**The Balanced Title Rule.** Todo h1–h3 usa la familia display, `text-wrap: balance` y -0.02em; todo párrafo usa `text-wrap: pretty`.

**The Tabular Count Rule.** Los números que cambian o se comparan (contador, consultas, hora) usan `.tabular` (tabular-nums).

## Layout

- **Contenedor:** 72rem centrado, con 20px de margen en celular y 32px desde md.
- **Ritmo de sección:** 80px arriba y abajo en celular, 112px desde md (la banda de contacto, 96px).
- **Retícula:** 12 columnas desde lg (1024px). Partición 7/5 en el hero, 5/7 en Reporte, Preguntas y Sobre mí; Cómo funciona va en 3 columnas desde md.
- **Breakpoints:** los de Tailwind: sm 640px, md 768px, lg 1024px. El menú de links aparece recién en lg; antes queda solo el wordmark y el botón.
- **Header:** fijo arriba, 64px (72px desde md), blanco al 95% con desenfoque y línea inferior. `scroll-padding-top: 5rem`.
- **Densidad:** aire generoso entre bloques (48px del título al contenido), listas compactas con divisores de 1px.

## Elevation & Depth

Profundidad corta y ambiental, teñida con la tinta (rgb 16 32 27). Las superficies suben del mostrador al blanco; la sombra solo acompaña a lo que es "objeto del producto".

**Shadow Vocabulary:**
- **Tarjeta** (`0 1px 2px rgb(16 32 27 / 0.06), 0 8px 24px -8px rgb(16 32 27 / 0.14)`): tarjeta de precio, figura del reporte, botón primario del hero.
- **Flotante** (`0 2px 4px rgb(16 32 27 / 0.08), 0 18px 40px -12px rgb(16 32 27 / 0.28)`): el celular y la tarjeta de reporte solapada del hero.

**The Two Shadows Rule.** No hay una tercera sombra. Lo plano se separa con fondo mostrador y una línea de 1px.

## Shapes

- **Píldora** (999px): todos los botones, chips y números de paso.
- **Tarjeta** (20px): tarjetas, figura del reporte, marco de foto. La tarjeta solapada del hero usa 1.25rem (el mismo valor).
- **Chico** (12px): callout de garantía. Las barras del gráfico usan 8px y las marcas de resaltado 6px.
- **Celular:** bisel de 2.4rem con pantalla interior de 1.95rem (radio concéntrico con 0.625rem de bisel).
- **Burbujas:** 1.1rem con la esquina del lado del hablante cerrada a 0.35rem.
- **Bordes:** 1px en línea (#dde3dc); el botón secundario usa tinta al 15%.

## Components

### Buttons
Píldoras firmes, nunca fantasmas sobre blanco.
- **Primario:** verde Pobit, texto blanco 600 a 1.05rem, alto mínimo 3.25rem, 28px de lado. Hover a verde hondo. En el hero lleva sombra de tarjeta.
- **Header:** el mismo primario a 2.75rem de alto, 20px de lado y 0.95rem.
- **Secundario (WhatsApp):** blanco con borde de tinta al 15% que pasa al 40% en hover, ícono de globo en verde hoja. Se muestra solo cuando hay número cargado.
- **Sobre verde:** blanco con texto verde noche, hover a #eef6f2; el secundario sobre verde es borde blanco al 50%.
- **Foco:** anillo de 3px en verde hoja con 3px de separación, global.

### Cards
Blancas, borde de línea, radio de tarjeta, sombra de tarjeta, 24–40px de relleno. La de precio se parte 5/7 con un divisor de 1px.

### Callout
Fondo verde claro (#eef6f2), radio chico, 20px, texto verde noche. Hoy lo usa la garantía.

### Chips
"Ejemplo": píldora mostrador con borde de línea, label 600 en tinta suave. Va en todo dato de demostración.

### Navigation
Links 500 a 0.95rem en tinta suave, hover a tinta, separados 32px. Ancla a secciones de la misma página.

### Fila de servicio
Lista con divisores de 1px y sin tarjetas (`IndiceServicios`). Cada fila es un solo link y muestra el nombre del servicio en display 700 (1.5rem, 1.75rem desde md), la bajada (`resultado`) en tinta, el apoyo (`problema`, sin comillas) en tinta suave, en `/servicios` una línea de plazo y precio en 600 (`datos`), la firma mini y "Ver el servicio" en verde Pobit 600 con flecha que se corre 4px en hover. 7/5 desde md; en celular se apila (texto, firma, link) con 2rem de relleno vertical, así que el objetivo táctil ocupa todo el ancho. Hover: fondo de tinta al 3%. Se excluyen ids con `excluir` (el bot en la home, el servicio actual en su subpágina). Con `titulo` abre con un h2 y sube un borde superior; sin `titulo` se rotula "Servicios" y sigue a un hero.

### Lists
Listas con divisores de 1px en línea. "Incluye" con tilde verde hoja; "No incluye" con guión en tinta suave al 70%. Preguntas en `<details>` con un "+" que gira 45° (300ms).

### Signature: la charla en el celular
Bisel tinta con barra de estado (hora, isla, señal, batería), cabecera de contacto con avatar de iniciales y chip "Ejemplo". Cliente a la izquierda en mostrador; bot a la derecha en verde Pobit con texto blanco y la hora con el desenlace ("respondió solo", "pasada a Carlos"). Se reproduce una vez al entrar: los mensajes aparecen con desplazamiento de 10px y desenfoque, aparece "escribiendo…", el contador sube en uno y la fila nueva se pinta de amarillo de izquierda a derecha. Curva `cubic-bezier(0.16, 1, 0.3, 1)`. Con `prefers-reduced-motion`, todo queda en su estado final.

### Signature: el reporte
Tarjeta con título display 700, rótulo de ejemplo, filas dt/dd con divisores y números tabulares. En la versión grande, barras apiladas de 7 días (verde Pobit = resueltas solas, verde claro = pasadas a una persona) sobre fondo mostrador.

### Signature: la planilla
Tarjeta con título display 700 ("Lista de precios, 07:00") y chip "Ejemplo". Dos columnas: "Lista del proveedor" a la izquierda y "Tu lista" a la derecha, con filas de 5rem alineadas, divisores de 1px y precios tabulares. Las celdas que cambiaron se pintan con el resaltador y llevan debajo el rótulo "actualizado solo, 07:00" en label. En la versión grande el marcador se pasa de izquierda a derecha celda por celda y el rótulo aparece después; con `prefers-reduced-motion` queda todo en su estado final.

### Signature: la pantalla
Ventana de aplicación sin marca, con barra mostrador, título "Pedidos" y chip "Ejemplo". Arriba, la lista de pedidos con número tabular y estado en texto (el pedido abierto va sobre fondo verde claro); abajo, la ficha abierta con cliente, artículos y un historial con hora. El paso que el sistema cumplió solo ("Stock descontado solo") es lo único amarillo. El historial entra en secuencia una vez; en la versión mini solo se pinta la marca.

### Firmas: tamaños
Las tres firmas (celular, planilla, pantalla) comparten la prop `tamano`. **Grande** (máx. 25–26rem) va en el hero de cada subpágina y tiene su escena animada, que arranca cuando la transición de página terminó. **Mini** (máx. 17rem) va en la fila de servicio: no tiene escena, solo se pinta su marca amarilla cuando la fila entra; lleva `aria-hidden` y su texto equivalente es el de la fila. Las dos llevan el chip "Ejemplo" y están dibujadas con HTML, SVG y tokens, sin imágenes.

### Steps
Número en círculo verde Pobit de 2.75rem, conector de 1px en verde claro, título, texto y una línea de lo que el dueño recibe en verde hondo 600.

## Motion

El movimiento es un pedido explícito de Pedro: que el sitio se sienta fluido y profesional. Reemplaza la regla anterior de un solo momento animado por página. Lo que se mantiene es el criterio: cada movimiento explica un estado, una relación o un cambio del contenido que lo lleva, y ninguno se repite igual en todo el sitio. Diez secciones con el mismo fade-up son una plantilla.

### Tokens
Están en `@theme static` de `src/styles/global.css`.
- **Duraciones:** `--duration-corta` 150ms (feedback y salidas), `--duration-media` 350ms (estado, capa, menú), `--duration-larga` 550ms (aparición al entrar).
- **Curvas:** `--ease-salida` `cubic-bezier(0.16, 1, 0.3, 1)` para todo lo que llega; `--ease-entrada` `cubic-bezier(0.7, 0, 0.84, 0)` para lo que se va. `--ease-suave` `cubic-bezier(0.33, 1, 0.68, 1)` y `--ease-cierre` `cubic-bezier(0.4, 0, 0.2, 1)` para capas que se abren y cierran a la vista (la salida exponencial termina en 100ms y el menú no se llegaría a ver); `--ease-morph` simétrica para lo que cambia de tamaño entre páginas. Sin rebote ni elástico.
- **Distancias:** `--distancia-corta` 6px, `--distancia-media` 16px, `--distancia-larga` 32px. **Desenfoque:** `--desenfoque-suave` 4px, `--desenfoque-titulo` 10px.
- Lo que se cierra es más rápido que lo que se abre: el menú abre en 420ms y cierra en 220ms; el acordeón abre en 350ms y cierra en 200ms. El cruce entre páginas es la excepción: sale y entra en lo mismo para que la opacidad sume 1.

### Una aparición por tipo de contenido
Cada una ocurre una sola vez, cuando el contenido llega al 90% inferior de la pantalla.
- **Títulos (h2):** de borroso a nítido, con 6px de subida. Es el único lugar con desenfoque más allá de la transición de página. Los h1 hacen un desenfoque corto (4px) al cargar, sin opacidad, para no demorar el primer dibujo.
- **Barras del reporte:** crecen desde la base con `scaleY`, una tras otra (90ms), y después el resaltador marca "lo más consultado".
- **Tildes de "Qué incluye":** se dibujan con `stroke-dashoffset`, uno tras otro (130ms).
- **Filas del índice de servicios:** entran desde la izquierda con 32px, escalonadas. El divisor no se mueve.
- **Pasos de "Cómo funciona":** el número aparece, su línea se dibuja hacia el paso siguiente y el texto se descubre de arriba hacia abajo con `clip-path`. En escritorio se encadenan (200ms entre pasos, unos 0,9s en total); en celular cada paso se dispara al llegar.
- **Precio:** sin conteo. Un precio que cuenta desde 0 no informa nada; el conteo queda para mediciones (consultas atendidas). El precio llega con la aparición normal de su sección.
- **Banda de cierre:** el verde se abre con `clip-path` desde adentro hasta el ancho completo.
- **Antes y después:** el "después" llega desde la derecha 300ms después.
- **Firmas y la charla del hero:** son escenas con su propia secuencia y arrancan cuando ya se ven. El resaltador amarillo se pasa de izquierda a derecha y sigue marcando solo "lo que el sistema hizo solo": la planilla, la charla, el paso de stock, el producto más consultado.
- **Hero:** el texto entra en cascada corta (4 piezas, 90ms; sube y se aclara, sin desenfoque), el celular sube, el reporte llega al final.

### Entre páginas
View Transitions de Astro (`ClientRouter`). El contenido se funde con un desenfoque de 6px en 320ms; lo que sale y lo que entra comparten duración y curva, así suman opacidad 1 en todo momento y no hay bache (medido). El encabezado es un grupo aparte (`transition:name="encabezado"`) y no se mueve. La firma de la fila del índice y la firma grande de la subpágina comparten `transition:name="firma-<id>"` y se transforman una en la otra en 600ms con `--ease-morph`; las dos imágenes se funden con la misma duración y curva y el grupo recorta lo que se pase de su caja.

### Estados
- **Botones:** hover con sombra flotante que crece en un pseudo-elemento (el botón no se mueve de debajo del puntero); al apretar se hunde a 0.975. Solo con `(hover: hover)`.
- **Filas de servicio:** el fondo se tiñe, el texto se corre 6px y la flecha avanza 4px. La fila, que es el blanco del puntero, queda quieta.
- **Links de navegación:** una línea se dibuja bajo el link en hover.
- **Foco:** el anillo de 3px aparece desde el borde del elemento en 150ms.
- **Encabezado:** al bajar se compacta. Fondo, línea y sombra son pseudo-elementos que se achican con `scaleY`, así que la caja de layout no cambia y la página no se corre. Con el menú abierto vuelve a su tamaño.
- **Menú del celular:** se revela con `clip-path` y 12px de caída, sus links entran escalonados (60ms), el ícono gira de tres rayas a cruz. El texto no cambia de opacidad, así el contraste se mantiene durante la animación.
- **Acordeón:** altura fluida con `interpolate-size: allow-keywords` y `::details-content`; es el único movimiento de layout y está acotado a un `<details>` y a una acción del usuario. Sin soporte, abre y cierra de golpe.

### Reglas
- Se animan `transform`, `opacity`, `filter` y `clip-path`. Excepciones: la altura del acordeón y el barrido del resaltador (`background-size`), que es solo pintura y permite que la marca siga el texto si se parte en dos líneas.
- **Mejora progresiva:** sin JS el contenido está a la vista. La clase `mov-listo` (que agrega un script de `Base.astro`) es la única que lo oculta antes de su aparición, y se saca sola si el script de movimiento no carga en 3 segundos.
- **`prefers-reduced-motion`:** no hay estado inicial, nada se anima y todo carga en su estado final. Los estados ocultos están dentro de `@media (prefers-reduced-motion: no-preference)`.
- Sin librerías: CSS y un script chico (`src/components/Movimiento.astro`, con cálculos puros en `src/lib/movimiento.ts`).

## Do's and Don'ts

### Do:
- **Do** usar el amarillo resaltador (#ffd84d) solo sobre lo que el sistema hizo solo.
- **Do** rotular "Ejemplo" todo dato, comercio o precio de demostración.
- **Do** alternar secciones blancas y mostrador (#f3f5f1) separadas por una línea de 1px (#dde3dc).
- **Do** usar píldoras (999px) para toda acción y radio de 20px para tarjetas.
- **Do** dibujar los íconos como SVG de trazo 1.8 con puntas redondeadas, en verde hoja (#1f8a6c).
- **Do** mostrar el botón de WhatsApp solo cuando existe el número; si falta, texto plano.
- **Do** respetar `prefers-reduced-motion` mostrando el estado final.
- **Do** darle a cada tipo de contenido su propia aparición, una sola vez, y animar solo `transform`, `opacity`, `filter` y `clip-path`.

### Don't:
- **Don't** repetir el mismo fade-up en todas las secciones, ni usar rebote o elástico.
- **Don't** usar el amarillo en botones, títulos, fondos ni decoración.
- **Don't** armar filas de tres tarjetas iguales con íconos, ni usar azul genérico.
- **Don't** publicar métricas, testimonios o logos de clientes que no existan.
- **Don't** usar capturas de WhatsApp ni su marca: la charla se dibuja con burbujas propias.
- **Don't** agregar una tercera sombra ni sombras duras desplazadas.
- **Don't** poner textos chiquitos en mayúsculas sobre los títulos (kickers/eyebrows).
- **Don't** pintar con verde Pobit más de una superficie grande por página.
