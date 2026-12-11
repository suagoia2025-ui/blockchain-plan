<script setup lang="ts">
import { onMounted, onUnmounted, ref, watch } from "vue";
import { withBase } from "vitepress";

const props = withDefaults(
  defineProps<{
    /** Ruta bajo public/, p. ej. /mindmap/curso-web3.md */
    src?: string;
    height?: string;
  }>(),
  { src: "/mindmap/curso-web3.md", height: "480px" }
);

const svgRef = ref<SVGSVGElement | null>(null);
let mm: { destroy: () => void } | null = null;

async function renderMap() {
  if (!svgRef.value) return;

  const res = await fetch(withBase(props.src));
  if (!res.ok) {
    return;
  }
  const markdown = await res.text();

  const { Transformer } = await import("markmap-lib");
  const { Markmap, loadCSS, loadJS } = await import("markmap-view");

  loadCSS();
  loadJS();

  mm?.destroy();
  svgRef.value.innerHTML = "";
  const transformer = new Transformer();
  const { root } = transformer.transform(markdown);
  mm = Markmap.create(svgRef.value, { duration: 400 }, root);
}

onMounted(() => {
  void renderMap();
});

watch(
  () => props.src,
  () => {
    void renderMap();
  }
);

onUnmounted(() => {
  mm?.destroy();
  mm = null;
});
</script>

<template>
  <div class="interactive-frame mindmap">
    <svg ref="svgRef" class="mindmap__svg" :style="{ height, width: '100%' }" />
  </div>
</template>

<style scoped>
.mindmap__svg {
  display: block;
}
</style>
