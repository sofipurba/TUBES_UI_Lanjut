<script setup>
import AppBadge from '@/components/ui/AppBadge.vue'

/** Versi daftar (list) dari kartu proyek, dipakai lewat dynamic component di arsip. */
defineProps({
  project: { type: Object, required: true },
  member: { type: Object, default: null },
})
const emit = defineEmits(['open'])
</script>

<template>
  <article class="row" :style="{ '--accent': member?.accent || 'var(--c-partition)' }">
    <span class="spine" aria-hidden="true"></span>
    <div class="main">
      <h3>
        <button type="button" class="stretch" @click="emit('open', project.id)">{{ project.title }}</button>
      </h3>
      <p class="muted">{{ project.summary }}</p>
    </div>
    <div class="side">
      <AppBadge>{{ project.category }}</AppBadge>
      <span class="small">{{ member?.name }}, {{ project.year }}</span>
    </div>
  </article>
</template>

<style scoped>
.row {
  position: relative;
  display: grid;
  grid-template-columns: 8px 1fr auto;
  gap: var(--space-5);
  align-items: center;
  padding: var(--space-4) var(--space-5) var(--space-4) 0;
  background: var(--c-paper);
  box-shadow: var(--shadow-paper);
  border-radius: var(--radius-paper);
}
.row:hover {
  box-shadow: var(--shadow-lift);
}
.spine {
  align-self: stretch;
  background: var(--accent);
}
h3 {
  font-size: 1.05rem;
  margin-bottom: var(--space-1);
}
.main p {
  margin: 0;
  font-size: 0.95rem;
}
.side {
  display: grid;
  justify-items: end;
  gap: 4px;
}
.small {
  font-size: var(--fs-sm);
  color: var(--c-ink-soft);
}
.stretch {
  all: unset;
  cursor: pointer;
}
.stretch::after {
  content: '';
  position: absolute;
  inset: 0;
}
.stretch:focus-visible {
  outline: 3px solid var(--c-note);
}
@media (max-width: 600px) {
  .row {
    grid-template-columns: 8px 1fr;
  }
  .side {
    grid-column: 2;
    justify-items: start;
  }
}
</style>
