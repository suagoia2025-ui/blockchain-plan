# Mapa de conceptos (grafo)

El componente **GraphView** lee un JSON desde `public/` y pinta el grafo con **Cytoscape** + layout **dagre**.

<GraphView src="/graph.json" height="460px" />

## Formato de `graph.json`

Puedes usar un **array** de nodos y aristas (formato Cytoscape) u objetos con `nodes` / `edges`. Cada nodo debe tener `data.id` y conviene `data.label` para el texto visible.

<CollapsibleExample title="Ejemplo mínimo (referencia)" :bubble="true">

```json
[
  { "data": { "id": "a", "label": "Nodo A" } },
  { "data": { "id": "b", "label": "Nodo B" } },
  { "data": { "id": "ab", "source": "a", "target": "b" } }
]
```

</CollapsibleExample>

Edita el archivo en `docs/public/graph.json` y recarga la página.
