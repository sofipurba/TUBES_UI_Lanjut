<script setup>
defineProps({
  as: { type: String, default: 'section' },
  tone: { type: String, default: 'paper', validator: (v) => ['paper', 'note', 'plain'].includes(v) },
  padded: { type: Boolean, default: true },
})
</script>

<template>
  <component :is="as" :class="['card', `card-${tone}`, { 'card-padded': padded }]">
    <header v-if="$slots.header" class="card-header">
      <slot name="header" />
    </header>
    <slot />
    <footer v-if="$slots.footer" class="card-footer">
      <slot name="footer" />
    </footer>
  </component>
</template>

<style scoped>
.card {
  position: relative;
  border-radius: var(--radius-paper);
}
.card-padded {
  padding: var(--space-6);
}
.card-paper {
  background: var(--c-paper);
  box-shadow: var(--shadow-paper);
}
.card-note {
  background: var(--c-note);
  color: var(--c-on-note);
  box-shadow: 0 10px 16px -12px rgba(0, 0, 0, 0.5);
}
.card-plain {
  border: 1.5px dashed var(--c-line);
}
.card-header {
  margin-bottom: var(--space-4);
}
.card-footer {
  margin-top: var(--space-6);
  padding-top: var(--space-4);
  border-top: 1px solid var(--c-line);
  display: flex;
  gap: var(--space-3);
  flex-wrap: wrap;
}
</style>
