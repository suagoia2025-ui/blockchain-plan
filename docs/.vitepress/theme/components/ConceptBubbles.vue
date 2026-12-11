<script setup lang="ts">
defineProps<{
  items: { id: string; label: string }[];
  modelValue: string;
}>();

const emit = defineEmits<{ (e: "update:modelValue", v: string): void }>();

function shortLabel(text: string, max = 42) {
  const t = text.trim();
  return t.length <= max ? t : t.slice(0, max - 1) + "…";
}
</script>

<template>
  <div class="concept-bubbles" role="tablist" aria-label="Conceptos de esta sección">
    <button
      v-for="it in items"
      :key="it.id"
      type="button"
      role="tab"
      class="concept-bubbles__chip"
      :aria-selected="modelValue === it.id"
      @click="emit('update:modelValue', it.id)"
    >
      {{ shortLabel(it.label) }}
    </button>
  </div>
</template>

<style scoped>
.concept-bubbles {
  display: flex;
  flex-wrap: wrap;
  gap: 0.45rem;
  margin: 0.75rem 0 1rem;
}

.concept-bubbles__chip {
  font-family: var(--vp-font-family-base);
  font-size: 0.78rem;
  line-height: 1.2;
  padding: 0.35rem 0.65rem;
  border-radius: 999px;
  border: 1px solid var(--vp-c-divider);
  background: var(--vp-c-bg-soft);
  color: var(--vp-c-text-2);
  cursor: pointer;
  transition: background 0.15s ease, border-color 0.15s ease, color 0.15s ease;
}

.concept-bubbles__chip:hover {
  border-color: var(--vp-c-brand-1);
  color: var(--vp-c-text-1);
}

.concept-bubbles__chip[aria-selected="true"] {
  border-color: var(--vp-c-brand-1);
  background: var(--vp-c-brand-soft);
  color: var(--vp-c-brand-1);
  font-weight: 600;
}
</style>
