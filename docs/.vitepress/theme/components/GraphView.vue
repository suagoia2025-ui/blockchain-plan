<script setup lang="ts">
import type { Core, ElementDefinition } from "cytoscape";
import { onMounted, onUnmounted, ref, watch } from "vue";
import { withBase } from "vitepress";

const props = withDefaults(
  defineProps<{
    /** Ruta bajo public/, p. ej. /graph.json */
    src?: string;
    height?: string;
  }>(),
  { src: "/graph.json", height: "420px" }
);

const root = ref<HTMLElement | null>(null);
let cy: Core | null = null;

async function loadAndLayout() {
  if (!root.value) return;

  const res = await fetch(withBase(props.src));
  if (!res.ok) {
    root.value.textContent = `No se pudo cargar ${props.src} (${res.status})`;
    return;
  }
  const data = await res.json();

  const cytoscape = (await import("cytoscape")).default;
  const cdagre = await import("cytoscape-dagre");
  cytoscape.use(cdagre.default);

  const elements = normalizeElements(data);

  cy?.destroy();
  cy = cytoscape({
    container: root.value,
    elements,
    style: [
      {
        selector: "node",
        style: {
          label: "data(label)",
          "text-valign": "center",
          "text-halign": "center",
          "font-size": "11px",
          "background-color": "#14b8a6",
          color: "#fff",
          width: 120,
          height: 36,
          shape: "roundrectangle",
        },
      },
      {
        selector: "edge",
        style: {
          width: 2,
          "line-color": "#64748b",
          "target-arrow-color": "#64748b",
          "target-arrow-shape": "triangle",
          "curve-style": "bezier",
        },
      },
    ],
    layout: {
      name: "dagre",
      rankDir: "TB",
      nodeSep: 50,
      rankSep: 80,
      padding: 24,
    },
  });

  cy.fit(undefined, 32);
}

function normalizeElements(data: unknown): ElementDefinition[] {
  if (Array.isArray(data)) return data as ElementDefinition[];
  const d = data as {
    elements?: unknown;
    nodes?: { data: Record<string, string> }[];
    edges?: { data: Record<string, string> }[];
  };
  if (d.elements) {
    if (Array.isArray(d.elements)) return d.elements as ElementDefinition[];
    const el = d.elements as { nodes?: unknown[]; edges?: unknown[] };
    const nodes = (el.nodes ?? []) as ElementDefinition[];
    const edges = (el.edges ?? []) as ElementDefinition[];
    return [...nodes, ...edges];
  }
  if (d.nodes || d.edges) {
    return [
      ...((d.nodes ?? []) as ElementDefinition[]),
      ...((d.edges ?? []) as ElementDefinition[]),
    ];
  }
  return [];
}

onMounted(() => {
  void loadAndLayout();
});

watch(
  () => props.src,
  () => {
    void loadAndLayout();
  }
);

onUnmounted(() => {
  cy?.destroy();
  cy = null;
});
</script>

<template>
  <div class="interactive-frame graph-view">
    <div ref="root" class="graph-view__cy" :style="{ height }" />
  </div>
</template>

<style scoped>
.graph-view__cy {
  width: 100%;
  min-height: 280px;
}
</style>
