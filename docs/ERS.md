# ERS: sitio y embudo de Pedro Berecibar Studio

Especificación de requisitos del MVP. Lo que dependa del posicionamiento (Sprint 2) queda marcado **[S2]** y se completa cuando Pedro lo apruebe.

## 1. Objetivo

Que un dueño o responsable de una pyme entre al sitio, entienda en 10 segundos qué problema le resuelve Pedro, confíe lo suficiente y pida un diagnóstico gratuito. Del otro lado, Pedro tiene que tener un proceso repetible para pasar de ese contacto a una propuesta.

**Métrica del MVP:** diagnósticos agendados por mes. Las métricas secundarias son la tasa de conversión visita → contacto y el tiempo desde el contacto hasta la propuesta.

## 2. Oferta

- **Servicios:** desarrollo de software a medida, automatización de procesos y chatbots (WhatsApp/web) integrados a las herramientas de gestión del negocio.
- **Perfil:** estudiante avanzado de Ingeniería en Sistemas (UTN FRC), especializado en IA y automatización.
- **Cliente principal, nicho y paquetes con alcance:** [S2].
- **Precios:** no se publican en el sitio, salvo que en S2 se decida mostrar un "desde".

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
