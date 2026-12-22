# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

- **Usuario principal:** el dueño de un comercio o distribuidora de Córdoba, de 2 a 20 personas (corralón, ferretería, repuestos, mayorista). Vende por WhatsApp y lleva el stock y los precios en una planilla o en un sistema de gestión.
- **Cuándo llega al sitio:** entre una atención y otra, por un link que le pasaron por WhatsApp, desde Google o después de un mensaje de prospección. Entra tanto desde el celular como desde la computadora del local, así que **el diseño tiene que funcionar igual de bien en los dos** (decisión de Pedro).
- **Qué quiere resolver:** decidir en pocos minutos si vale la pena una charla de diagnóstico de 20 minutos con Pedro.
- **Audiencia secundaria:** pymes de cualquier rubro que viven en planillas, y quienes llegan desde LinkedIn o GitHub a ver el trabajo de Pedro.

## Product Purpose

Pobit es la marca de Pedro Oscar Berecibar, desarrollador de Córdoba. Hace automatizaciones, chatbots integrados a las herramientas de gestión y sistemas chicos para pymes. El sitio existe para que un dueño de pyme entienda qué problema le resuelve, confíe y agende un diagnóstico gratuito.

**Éxito:** diagnósticos agendados por mes. Objetivo de negocio: 3 pilotos en los 90 días siguientes al lanzamiento.

## Positioning

- **Trabaja con los datos reales del comercio:** su lista de precios y su stock, no respuestas genéricas.
- **Resultado medible:** se acuerda antes de empezar un criterio de aceptación y cada semana hay un reporte.
- **Garantía escrita:** si no se cumple lo acordado, se ajusta sin costo, con tope. Si aun así no se cumple, se devuelve una parte.
- **Precio a la vista:** se publica el "desde", cuando casi nadie en el rubro lo hace.
- **Cercanía:** es una persona en Córdoba que puede ir al local.

El agente de IA que trae WhatsApp Business y los chatbots por suscripción no pueden afirmar todo esto con verdad.

## Operating Context

- El dueño compara con el bot que trae WhatsApp Business, con los productos por suscripción y con la opción de contratar a alguien más.
- Usa WhatsApp, planillas (Excel o Google Sheets), un sistema de gestión, una tienda online y medios de pago.
- **Embudo:** sitio → formulario corto, WhatsApp o agenda → diagnóstico de 20 minutos → propuesta de una página → piloto de 3 semanas → reporte y testimonio.

## Capabilities and Constraints

**Paquetes:**
1. Piloto "Consultas por WhatsApp": 3 semanas, precio cerrado, criterio de aceptación y garantía.
2. Automatización con tablero.
3. Sistema o integración a medida.
4. Soporte mensual.

**Restricciones:**
- **Capacidad:** un piloto a la vez. El sitio no promete plazos de menos de 3 semanas.
- **Stack:** Astro, Tailwind v4 y Cloudflare. Hay CI con axe a 360 y 1280 px, Lighthouse ≥ 95 y el detector de Impeccable.
- **Idioma:** español rioplatense, con voseo y sin jerga técnica en lo que lee el cliente.
- **Confidencialidad:** el repo es público. Nada de la empresa donde trabaja Pedro, ni de sus clientes.

**Términos:** piloto, criterio de aceptación, derivar, reporte semanal, diagnóstico.

**Texto visible:** el botón dice "Agendá una reunión sin costo". "Diagnóstico" queda como nombre interno de la reunión inicial de 20 minutos.

**Sin decidir:** los montos exactos (están en el repo privado y entran al sitio en T2.2), el canal de agenda y el email de contacto.

## Brand Commitments

- **Nombre:** Pobit, de las iniciales de Pedro Oscar Berecibar. Se pronuncia "pó-bit". Siempre va con la bajada "Automatización y software para pymes".
- **Logotipo:** tiene que leerse "Pobit", nunca "POB IT" ni "pob". Hay que diseñarlo, porque todavía no existe ninguna identidad visual.
- **Pedro aparece con nombre y foto real:** la marca no esconde que es una persona ni sugiere un equipo que no existe.
- **Voz:** directa, rioplatense, concreta y honesta sobre los límites. Ver `.agents/product-marketing.md`.
- **Palabras prohibidas:** "IT", "Studio", "soluciones innovadoras", "transformación digital", "líder" e "IA" como argumento principal.
- **Referencias de Pedro:** le gustan docker.com y stripe.com. El análisis de referencias está en el repo privado (`diseno/referencias.md`).
- **Dirección elegida (21/12/2026):** el estándar de la categoría, jugado derecho, con la terminación de Mercado Pago y Tiendanube. Pedro eligió "Lo habitual" en la ronda de dirección; el sistema está en `DESIGN.md`.
- **Restricción explícita de Pedro:** el diseño no puede parecer hecho con IA. El primer canvas fue rechazado por eso: fondo crema, etiquetas en monoespaciada, píldora sobre el título y título en dos tonos.

## Evidence on Hand

- **Casos:** hay casos anonimizados de sistemas de gestión, importación masiva de planillas y control automático de datos. Cada uno necesita la aprobación de Pedro antes de publicarse (T2.3).
- **Demo:** un chatbot de consultas de precio y stock sobre un negocio de prueba, todavía por construir (T3.6).
- **Foto de Pedro:** Pedro va a sacar una nueva. Hasta entonces se diseña con un lugar reservado, sin foto de stock.
- **No existen todavía y no se inventan:** métricas de clientes, testimonios, logos de clientes ni reseñas.

## Product Principles

1. **Lo que se dice, se puede mostrar.** Cada afirmación tiene un caso, una demo o un compromiso escrito detrás.
2. **El dueño entiende el precio, el resultado y cómo se mide antes de hablar.**
3. **Una persona real, no una agencia.** La cercanía es una ventaja que no se disimula.
4. **El resultado del comercio va primero; la tecnología, al final.**
5. **Menos es más creíble.** Un sitio corto y concreto genera más confianza que uno lleno de promesas.

## Accessibility & Inclusion

- WCAG 2.2 AA, verificado con axe en la CI a 360 y 1280 px.
- Hay usuarios de 40 a 65 años, a veces en un celular de gama media y con mala conexión. Hacen falta texto legible, contraste alto, objetivos táctiles grandes y páginas livianas (Lighthouse ≥ 95 en el celular).
