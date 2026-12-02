<script setup>
defineProps({
  tone: {
    type: String,
    default: 'neutral',
    validator: (v) => ['neutral', 'led', 'note', 'alert', 'partition'].includes(v),
  },
})
</script>

<template>
  <span :class="['badge', `badge-${tone}`]"><slot /></span>
</template>

<style scoped>
.badge {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 2px 10px;
  border-radius: var(--radius-pill);
  font-size: 0.8rem;
  font-weight: 600;
  line-height: 1.6;
}
.badge-neutral {
  background: var(--c-partition-soft);
  color: var(--c-ink);
}
.badge-partition {
  background: var(--c-partition);
  color: var(--c-on-accent);
}
.badge-led {
  background: var(--c-led-soft);
  color: var(--c-led);
}
.badge-note {
  background: var(--c-note-soft);
  color: var(--c-ink);
}
.badge-alert {
  background: var(--c-alert-soft);
  color: var(--c-alert);
}
</style>
