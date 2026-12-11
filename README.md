# Apuntes — Web3, Blockchain e IA

Documentación viva en español del curso: **Markdown**, **buscador local** (VitePress) y piezas interactivas (grafo de conceptos, mapa mental, tablero de capturas del día 1).

## Requisitos

- **Node.js** 18 o superior  
- **npm** (viene con Node)

## Puesta en marcha

```bash
npm install
npm run docs:dev
```

Abre la URL que indique la consola (por defecto suele ser `http://localhost:5173`).

| Comando | Descripción |
|--------|-------------|
| `npm run docs:dev` | Servidor de desarrollo con recarga en caliente |
| `npm run docs:build` | Genera el sitio estático en `docs/.vitepress/dist` |
| `npm run docs:preview` | Sirve la build local para revisar antes de publicar |

## Contenido del curso

| Sección | Ruta en el sitio |
|--------|------------------|
| Inicio | `/` |
| **Día 1 — Fundamentos** | `/apuntes/dia-1` (tablero con capturas y resúmenes) |
| **Día 2 — Web3 y contratos** | `/apuntes/dia-2` |
| **Día 3 — IA y cadena** | `/apuntes/dia-3` (tablero con capturas y resúmenes) |
| Temas pendientes | `/apuntes/temas-pendientes` |
| Notas (libreta) | `/apuntes/notas` |
| Mapa (grafo interactivo) | `/mapa` |
| Mapa mental | `/mindmap` |

Los textos del curso se editan en **`docs/apuntes/`**. La barra lateral y la navegación se configuran en **`docs/.vitepress/config.ts`**.

## Estructura del repositorio

| Ruta | Uso |
|------|-----|
| `docs/index.md` | Página de inicio (hero y enlaces rápidos) |
| `docs/apuntes/` | Apuntes por día y seguimiento |
| `docs/public/` | Archivos servidos tal cual: `graph.json`, mindmaps, imágenes |
| `docs/public/imagenes-apoyo/dia-1/` | Capturas del día 1 |
| `docs/public/imagenes-apoyo/dia-3/` | Capturas del día 3 |
| `docs/data/dia-1-manifest.json` | Manifiesto del día 1 (resúmenes para el tablero) |
| `docs/data/dia-3-manifest.json` | Manifiesto del día 3 |
| `scripts/build-dia3-manifest.mjs` | Regenera `dia-3-manifest.json` desde `imagenes-apoyo/dia-3/` |
| `docs/.vitepress/` | Configuración de VitePress y tema (componentes Vue) |

## Scripts auxiliares (`scripts/`)

- **`build-dia1-media.py`** — Regenera el manifiesto del día 1 a partir de las imágenes en `docs/public/imagenes-apoyo/dia-1/`.
- **`inject-dia1-summaries.py`** — Rellena los textos de resumen de cada captura en `docs/data/dia-1-manifest.json`. Ejecútalo después de regenerar el manifiesto si quieres conservar los pies de foto descriptivos.

```bash
python3 scripts/build-dia1-media.py
python3 scripts/inject-dia1-summaries.py
node scripts/build-dia3-manifest.mjs
```

## Stack

- [VitePress](https://vitepress.dev/) (Vue 3)
- [Cytoscape](https://js.cytoscape.org/) + dagre para el grafo
- [Markmap](https://markmap.js.org/) para el mapa mental

---

*Contenido pedagógico: edita Markdown en `docs/` y vuelve a construir o a usar el servidor de desarrollo para ver los cambios.*
