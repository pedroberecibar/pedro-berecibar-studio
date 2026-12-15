import eslintPluginAstro from "eslint-plugin-astro";
import tseslint from "typescript-eslint";

export default [
  { ignores: ["dist/", ".astro/", "node_modules/", ".wrangler/", "playwright-report/", "test-results/", ".cloudflare/", ".claude/", ".agents/", ".gemini/", ".codex/"] },
  ...tseslint.configs.recommended,
  ...eslintPluginAstro.configs.recommended,
  {
    // Módulos puros: sin componentes, DOM ni estado de UI.
    files: ["src/lib/**/*.{ts,js}"],
    rules: {
      "no-restricted-imports": [
        "error",
        {
          patterns: [
            { group: ["**/*.astro"], message: "src/lib es puro: no importa componentes .astro." },
            { group: ["**/components/**", "~/components/**"], message: "src/lib es puro: no importa src/components." },
          ],
          paths: [
            { name: "react", message: "src/lib es puro: no importa react." },
          ],
        },
      ],
    },
  },
];
