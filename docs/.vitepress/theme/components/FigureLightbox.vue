<script setup lang="ts">
import { computed, ref } from "vue";
import { withBase } from "vitepress";

const props = defineProps<{
  src: string;
  alt: string;
  caption?: string;
}>();

const resolvedSrc = computed(() => withBase(props.src));
const open = ref(false);

function onKey(e: KeyboardEvent) {
  if (e.key === "Escape") open.value = false;
}
</script>

<template>
  <figure class="fig" @keydown="onKey">
    <button
      type="button"
      class="fig__thumb-wrap"
      :aria-label="'Ampliar imagen: ' + alt"
      @click="open = true"
    >
      <img class="fig__thumb" :src="resolvedSrc" :alt="alt" loading="lazy" />
    </button>
    <figcaption v-if="caption" class="fig__cap">{{ caption }}</figcaption>

    <Teleport to="body">
      <div
        v-if="open"
        class="fig__overlay"
        role="dialog"
        aria-modal="true"
        :aria-label="alt"
        @click.self="open = false"
      >
        <button type="button" class="fig__close" aria-label="Cerrar" @click="open = false">
          ×
        </button>
        <img class="fig__full" :src="resolvedSrc" :alt="alt" />
      </div>
    </Teleport>
  </figure>
</template>

<style scoped>
.fig {
  margin: 1.25rem 0;
}

.fig__thumb-wrap {
  display: inline-block;
  padding: 0;
  border: none;
  border-radius: 10px;
  overflow: hidden;
  cursor: zoom-in;
  background: var(--vp-c-bg-soft);
  line-height: 0;
}

.fig__thumb {
  max-width: min(100%, 720px);
  height: auto;
  display: block;
}

.fig__cap {
  margin-top: 0.5rem;
  font-size: 0.9rem;
  color: var(--vp-c-text-2);
}

.fig__overlay {
  position: fixed;
  inset: 0;
  z-index: 9999;
  background: rgba(0, 0, 0, 0.88);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 2rem;
  cursor: zoom-out;
}

.fig__full {
  max-width: 100%;
  max-height: 100%;
  object-fit: contain;
  cursor: default;
}

.fig__close {
  position: fixed;
  top: 1rem;
  right: 1rem;
  width: 2.5rem;
  height: 2.5rem;
  border: none;
  border-radius: 8px;
  font-size: 1.5rem;
  line-height: 1;
  cursor: pointer;
  background: var(--vp-c-bg);
  color: var(--vp-c-text-1);
}
</style>
