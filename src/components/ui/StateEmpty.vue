<script setup>
defineProps({
  title: { type: String, required: true },
  message: { type: String, default: '' },
})
</script>

<template>
  <div class="state-empty">
    <svg class="icon" viewBox="0 0 64 48" aria-hidden="true">
      <path d="M4 14h20l4 5h32v25H4z" fill="var(--c-note-soft)" stroke="currentColor" stroke-width="2.5" />
      <path d="M22 32h20" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-dasharray="3 5" />
    </svg>
    <h3>{{ title }}</h3>
    <p v-if="message" class="muted">{{ message }}</p>
    <div v-if="$slots.actions" class="actions"><slot name="actions" /></div>
  </div>
</template>

<style scoped>
.state-empty {
  display: grid;
  justify-items: center;
  text-align: center;
  padding: var(--space-12) var(--space-6);
  border: 2px dashed var(--c-line);
  border-radius: var(--radius-paper);
}
.icon {
  width: 72px;
  color: var(--c-ink-soft);
  margin-bottom: var(--space-4);
}
.actions {
  display: flex;
  gap: var(--space-3);
  flex-wrap: wrap;
  justify-content: center;
}
</style>
