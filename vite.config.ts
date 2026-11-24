// @lovable.dev/vite-tanstack-config already includes the following — do NOT add them manually
// or the app will break with duplicate plugins:
//   - TanStack devtools (dev-only, first), tanstackStart, viteReact, tailwindcss, tsConfigPaths,
//     nitro (build-only), VITE_* env injection, @ path alias, React/TanStack dedupe,
//     error logger plugins, and sandbox detection (port/host/strictPort).
import { defineConfig } from "@lovable.dev/vite-tanstack-config";

// Site 100% estático para hospedagem compartilhada (Hostinger), sem servidor Node:
// - nitro desligado (nada de servidor no deploy);
// - o TanStack Start pré-renderiza cada rota em HTML durante o build.
// Saída: dist/client/ (é essa pasta que sobe para o public_html do subdomínio).
export default defineConfig({
  nitro: false,
  // Servidor temporário do prerender só no IPv4 local (evita erro em máquinas sem IPv6).
  vite: { preview: { host: "127.0.0.1" } },
  tanstackStart: {
    server: { entry: "server" },
    prerender: {
      enabled: true,
      crawlLinks: true,
      autoSubfolderIndex: true,
      failOnError: true,
    },
    pages: [{ path: "/" }, { path: "/politica-de-privacidade" }],
  },
});
