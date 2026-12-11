<script setup lang="ts">
withDefaults(
  defineProps<{
    title?: string;
    /** Estilo tipo chip en el summary */
    bubble?: boolean;
    open?: boolean;
  }>(),
  { title: "Ver más", bubble: false, open: false }
);
</script>

<template>
  <details class="collapsible" :open="open">
    <summary :class="['collapsible__summary', bubble && 'collapsible__summary--bubble']">
      {{ title }}
    </summary>
    <div class="collapsible__body">
      <slot />
    </div>
  </details>
</template>

<style scoped>
.collapsible {
  margin: 1rem 0;
  border: 1px solid var(--vp-c-divider);
  border-radius: 10px;
  padding: 0.35rem 0.75rem 0.75rem;
  background: var(--vp-c-bg-soft);
}

.collapsible__summary {
  cursor: pointer;
  font-weight: 600;
  padding: 0.35rem 0;
  list-style: none;
}

.collapsible__summary::-webkit-details-marker {
  display: none;
}

.collapsible__summary--bubble {
  display: inline-flex;
  align-items: center;
  width: fit-content;
  padding: 0.25rem 0.65rem;
  border-radius: 999px;
  font-size: 0.85rem;
  font-weight: 600;
  background: var(--vp-c-brand-soft);
  color: var(--vp-c-brand-1);
}

.collapsible__body {
  padding-top: 0.5rem;
  color: var(--vp-c-text-2);
}

.collapsible__body :deep(p:first-child) {
  margin-top: 0;
}
</style>
