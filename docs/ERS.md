# ERS: sitio y embudo de Pobit

Especificación de requisitos del MVP. Lo que dependa del posicionamiento (Sprint 2) queda marcado **[S2]** y se completa cuando Pedro lo apruebe.

## 1. Objetivo

Que un dueño o responsable de una pyme entre al sitio, entienda en 10 segundos qué problema le resuelve Pedro, confíe lo suficiente y pida un diagnóstico gratuito. Del otro lado, Pedro tiene que tener un proceso repetible para pasar de ese contacto a una propuesta.

**Métrica del MVP:** diagnósticos agendados por mes. Las métricas secundarias son la tasa de conversión visita → contacto y el tiempo desde el contacto hasta la propuesta.

## 2. Oferta

- **Servicios:** desarrollo de software a medida, automatización de procesos y chatbots (WhatsApp/web) integrados a las herramientas de gestión del negocio.
- **Perfil:** estudiante avanzado de Ingeniería en Sistemas (UTN FRC), especializado en IA y automatización.
- **Cliente principal:** comercios y distribuidoras de Córdoba que venden por WhatsApp y llevan stock y precios en planillas o en un sistema de gestión (corralones, ferreterías, repuestos, mayoristas). Decide el dueño.
- **Promesa principal:** el WhatsApp del comercio responde solo las consultas de precio y stock, y cada semana el dueño ve cuántas atendió. Apoyos: un piloto con precio cerrado y resultado acordado antes de empezar, y la cercanía de alguien que está en Córdoba.
- **Paquetes:**
  1. **Piloto "Consultas por WhatsApp":** 3 semanas, precio cerrado, criterio de aceptación medible y garantía (ajuste sin costo con tope y devolución parcial si no se cumple).
  2. **Automatización con tablero:** una tarea con planillas automatizada, más un tablero con el resultado. Se cotiza tras el diagnóstico.
  3. **Sistema o integración a medida:** por etapas, tras el diagnóstico.
  4. **Soporte mensual:** monitoreo, ajustes menores y reporte semanal.
- **Precios:** se publica el "desde" del piloto y del soporte mensual. El resto se cotiza tras el diagnóstico. Los montos viven en el repo privado hasta que se publiquen en el sitio.
- **Capacidad:** un piloto a la vez. El sitio no promete plazos más cortos que 3 semanas.
- **Marca:** **Pobit**, de las iniciales de Pedro Oscar Berecibar. Se pronuncia "pó-bit" y va siempre con la bajada "Automatización y software para pymes". Pedro aparece con nombre y foto como quien hace el trabajo. Dominio: `pobit.com.ar`.

## 3. Requisitos funcionales

- **RF-01, Home:** promesa, para quién es, servicios, casos destacados, cómo trabajo, prueba social y CTA al diagnóstico.
- **RF-02, Servicios:** una sección o página por paquete, con el problema, lo que se entrega, los plazos típicos y un ejemplo.
- **RF-03, Casos:** listado y página de detalle (`/casos/[slug]`) con el problema, la solución, el stack, el resultado y una demo o capturas anonimizadas.
- **RF-04, Casos desde GitHub:** al compilar, el sitio lee los repos públicos con el topic `portfolio` (la API de GitHub) y genera o actualiza su tarjeta. Si la API falla, se usan los datos de la última build y la build no se rompe.
- **RF-05, Sobre mí:** la historia, la formación, el método de trabajo y la foto real.
- **RF-06, Contacto y calificación:** un formulario corto (rubro, problema, herramientas actuales, urgencia, presupuesto orientativo), WhatsApp y una agenda para el diagnóstico de 20 min.
- **RF-07, Embudo:** el envío del formulario le llega a Pedro por email (y opcionalmente a una planilla o CRM) con los datos ya calificados. Además, el cliente recibe una confirmación automática.
- **RF-08, Legales:** una política de privacidad con lo que se guarda del formulario.

## 4. Requisitos no funcionales

- **RNF-01:** Lighthouse ≥ 95 en Performance, Accessibility, Best Practices y SEO en móvil.
- **RNF-02:** axe sin violaciones a 360 y 1280 px. Nombres accesibles únicos.
- **RNF-03:** SEO local (Córdoba/Argentina) con JSON-LD de `ProfessionalService` y `Person`, un sitemap y Open Graph.
- **RNF-04:** español rioplatense neutro, sin jerga técnica en lo que lee el cliente, y sin promesas que no se puedan sostener.
- **RNF-05:** confidencialidad según `AGENTS.md`.
- **RNF-06:** analítica respetuosa de la privacidad (Plausible o Umami), con eventos para CTA, formulario y WhatsApp.

## 5. Fuera del MVP

La versión en inglés, un blog, un chatbot propio en el sitio (candidato a demo en v2), un área de clientes y los pagos.

## 6. Criterios de aceptación del MVP

1. Las páginas RF-01 a RF-06 y RF-08 están publicadas en el dominio definitivo.
2. Un envío de prueba del formulario llega a Pedro y genera la confirmación al cliente.
3. Hay 3 casos publicados, aprobados por Pedro, y al menos uno viene de GitHub automáticamente.
4. RNF-01 y RNF-02 están verificados en la CI.
