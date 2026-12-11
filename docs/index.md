---
layout: home

hero:
  name: "Web3, Blockchain e IA"
  text: "Apuntes del curso"
  tagline: Documentación viva en español — Markdown, buscador local y piezas interactivas.
  actions:
    - theme: brand
      text: Día 1 — Fundamentos
      link: /apuntes/dia-1
    - theme: brand
      text: Día 2 — Web3 y contratos
      link: /apuntes/dia-2
    - theme: brand
      text: Día 3 — IA y cadena
      link: /apuntes/dia-3
    - theme: alt
      text: Mapa (grafo)
      link: /mapa

features:
  - title: Teoría en Markdown
    details: Escribe en docs/apuntes/; VitePress genera navegación y búsqueda.
  - title: public/ servido tal cual
    details: graph.json, mindmaps e imágenes de apoyo accesibles por URL fija.
  - title: Tema con componentes Vue
    details: CollapsibleExample, FigureLightbox, GraphView y MindMap registrados globalmente.
---

## Estructura (igual que Curso Trafficker)

| Ruta | Uso |
|------|-----|
| `docs/*.md` | Inicio, mapa, mindmap |
| `docs/apuntes/` | Módulos o días del curso |
| `docs/public/` | Assets públicos (`/graph.json`, `/mindmap/...`) |
| `docs/public/imagenes-apoyo/dia-1/` | Capturas del día 1 renombradas (`NN_descripcion.png`) + manifest en `docs/data/dia-1-manifest.json` |

```bash
npm install
npm run docs:dev
```

Salida de producción: `docs/.vitepress/dist` (`npm run docs:build`).
