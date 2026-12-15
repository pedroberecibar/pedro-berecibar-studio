# Instrucciones para agentes

Este proyecto usa el [framework de agentes](https://github.com/pedroberecibar/framework-agentes). Lo lee cualquier agente: Claude Code, Antigravity o Codex.

**Convención:** una tarea = un worktree = una rama = un PR. Nunca se commitea a `main` y no se mergea sin aprobación del PM. Commits en Conventional Commits y merge con squash.

- **Commits** en español, terminando con la línea `Co-Authored-By` del agente.
- **Antes de dar una tarea por terminada:** `astro check`, lint, los tests de lo que tocaste y tus e2e en verde, con tu puerto propio. La suite completa la corre la CI; en local no se corre, por la memoria de la máquina.
- **Contratos:** `src/content.config.ts` (esquemas de las content collections) y `src/data/site.ts` (datos de contacto y de marca). Solo se cambian con permiso del PM.
- **Módulos puros:** `src/lib/` no importa componentes, DOM ni estado de UI. Lo verifica el lint.
- **Contenido:** cada campo nuevo de una collection va dentro del esquema, con un test que valide los archivos de contenido existentes.
- **Diseño:** toda UI pasa por la skill Impeccable (`.claude/skills/impeccable`, `.agents/skills/impeccable`). Sus hooks revisan cada archivo de UI que editás, y la CI corre `npx impeccable detect`: si encuentra patrones de diseño genérico de IA, la CI queda en rojo. Antes de diseñar, leé `PRODUCT.md` y `DESIGN.md` cuando existan.
- **Textos:** el copy se escribe con las skills `copywriting` y `copy-editing`, y todo texto visible pasa al final por `humanizer`. Cada afirmación tiene que poder respaldarse: nada de métricas inventadas ni superlativos ("líder", "el mejor", "soluciones innovadoras"). Se aceptan con la checklist "people-first" de Google. El contexto de marketing va en `.agents/product-marketing.md` (skill `product-marketing`): en este repo público no lleva precios, nombres de competidores ni datos de clientes, que quedan en el repo privado.
- **SEO:** `seo-audit`, `schema` (JSON-LD) y `ai-seo` (visibilidad en asistentes de IA).
- **Plan y contratos:** [`docs/plan-sprints.md`](docs/plan-sprints.md). Especificación: [`docs/ERS.md`](docs/ERS.md).

## Confidencialidad (regla dura)

- **Este repo es público.** No entra nada de la empresa donde trabaja Pedro, ni de sus clientes: ni código, ni datos, ni nombres, ni capturas, ni URLs internas. Los casos se publican anonimizados y solo con la aprobación de Pedro.
- **La estrategia no va acá:** la investigación de competidores, el inventario de proyectos, el posicionamiento y los precios van al repo privado `pedroberecibar/pedro-berecibar-studio-private`.
- **Inventario en `pc-trabajo`:** solo lectura. Del host sale únicamente un resumen anonimizado (el problema, la solución, el stack y el resultado), nunca archivos.
- **Si dudás si algo es confidencial, es confidencial:** preguntale al PM con `ask`.
