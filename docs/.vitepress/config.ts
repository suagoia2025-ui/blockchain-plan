import { defineConfig } from "vitepress";

export default defineConfig({
  lang: "es",
  title: "Apuntes — Web3, Blockchain e IA",
  description: "Documentación viva del curso (Markdown + piezas interactivas).",
  base: process.env.DOCS_BASE ?? "/",
  srcDir: ".",
  cleanUrls: true,
  themeConfig: {
    nav: [
      { text: "Inicio", link: "/" },
      { text: "Mapa (grafo)", link: "/mapa" },
      { text: "Mapa mental", link: "/mindmap" },
      { text: "Pendientes", link: "/apuntes/temas-pendientes" },
      { text: "Notas", link: "/apuntes/notas" },
    ],
    sidebar: [
      {
        text: "Curso (3 días)",
        items: [
          { text: "Día 1 — Fundamentos", link: "/apuntes/dia-1" },
          { text: "Día 2 — Web3 y contratos", link: "/apuntes/dia-2" },
          { text: "Día 3 — IA y cadena", link: "/apuntes/dia-3" },
        ],
      },
      {
        text: "Seguimiento",
        items: [
          { text: "Temas pendientes", link: "/apuntes/temas-pendientes" },
        ],
      },
      {
        text: "Notas",
        items: [{ text: "Libreta", link: "/apuntes/notas" }],
      },
    ],
    socialLinks: [],
    footer: {
      message: "Contenido pedagógico — edita Markdown en docs/",
      copyright: "",
    },
    search: { provider: "local" },
  },
});
