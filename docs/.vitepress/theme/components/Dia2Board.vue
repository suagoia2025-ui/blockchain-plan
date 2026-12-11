<script setup lang="ts">
import { computed, ref, watch } from "vue";
import FigureLightbox from "./FigureLightbox.vue";
import ConceptBubbles from "./ConceptBubbles.vue";
import manifest from "../../../data/dia-2-manifest.json";

type Slide = {
  id: string;
  src: string;
  title: string;
  created: string;
  file: string;
  summary?: string;
};
type Section = { id: string; label: string; slides: Slide[] };

const data = manifest as { title: string; sections: Section[] };

const sections = data.sections;
const activeSection = ref(sections[0].id);
const selectedSlide = ref(sections[0].slides[0].id);

const currentSection = computed(() => sections.find((s) => s.id === activeSection.value)!);

const bubbleItems = computed(() =>
  currentSection.value.slides.map((s) => ({
    id: s.id,
    label: titleCase(s.title),
  }))
);

const currentSlide = computed(() =>
  currentSection.value.slides.find((s) => s.id === selectedSlide.value)
);

watch(activeSection, (sid) => {
  const sec = sections.find((s) => s.id === sid)!;
  selectedSlide.value = sec.slides[0].id;
});

function titleCase(s: string) {
  return s
    .split(" ")
    .map((w) => (w.length ? w[0].toUpperCase() + w.slice(1) : w))
    .join(" ");
}

function slideSummary(sl: Slide) {
  const s = sl.summary?.trim();
  return s ? s : titleCase(sl.title);
}

/** Resumen del contenido de la diapositiva (sin fecha ni nombre de archivo). */
const caption = computed(() => {
  const sl = currentSlide.value;
  if (!sl) return "";
  return slideSummary(sl);
});
</script>

<template>
  <div class="dia2-board">
    <p class="dia2-board__lead">
      Hilo del <strong>día 2</strong> en el orden de las capturas (de la más antigua a la más reciente).
      Cada pie de foto resume el <strong>contenido</strong> de la diapositiva.
      Usa las <strong>pestañas</strong> para saltar entre bloques temáticos y las <strong>burbujas</strong> para recorrer diapositivas dentro del mismo bloque.
    </p>

    <div class="dia2-board__tabs" role="tablist" aria-label="Secciones del día 2">
      <button
        v-for="sec in sections"
        :key="sec.id"
        type="button"
        role="tab"
        class="dia2-board__tab"
        :aria-selected="activeSection === sec.id"
        @click="activeSection = sec.id"
      >
        {{ sec.label }}
      </button>
    </div>

    <ConceptBubbles v-model="selectedSlide" :items="bubbleItems" />

    <div v-if="currentSlide" class="dia2-board__figure">
      <FigureLightbox
        :src="currentSlide.src"
        :alt="slideSummary(currentSlide)"
        :caption="caption"
      />
    </div>
  </div>
</template>

<style scoped>
.dia2-board {
  margin-top: 1rem;
}

.dia2-board__lead {
  font-size: 0.95rem;
  color: var(--vp-c-text-2);
  margin-bottom: 1rem;
  line-height: 1.55;
}

.dia2-board__tabs {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  margin-bottom: 0.25rem;
  padding-bottom: 0.75rem;
  border-bottom: 1px solid var(--vp-c-divider);
}

.dia2-board__tab {
  font-family: var(--vp-font-family-base);
  font-size: 0.85rem;
  font-weight: 600;
  padding: 0.45rem 0.85rem;
  border-radius: 8px;
  border: 1px solid transparent;
  background: var(--vp-c-bg-soft);
  color: var(--vp-c-text-2);
  cursor: pointer;
  transition: background 0.15s ease, color 0.15s ease, border-color 0.15s ease;
}

.dia2-board__tab:hover {
  color: var(--vp-c-text-1);
  border-color: var(--vp-c-divider);
}

.dia2-board__tab[aria-selected="true"] {
  background: var(--vp-c-brand-soft);
  color: var(--vp-c-brand-1);
  border-color: var(--vp-c-brand-1);
}

.dia2-board__figure {
  margin-top: 0.5rem;
}

.dia2-board__figure :deep(.fig__thumb) {
  max-width: 100%;
}
</style>
