<script setup>
const props = defineProps({
  tabs: { type: Array, required: true }, // [{ id, label, count? }]
  modelValue: { type: String, required: true },
  label: { type: String, default: 'Tab' },
})
const emit = defineEmits(['update:modelValue'])

// Navigasi keyboard panah kiri/kanan sesuai pola tab WAI-ARIA
function onKeydown(e, index) {
  if (!['ArrowRight', 'ArrowLeft'].includes(e.key)) return
  const step = e.key === 'ArrowRight' ? 1 : -1
  const next = props.tabs[(index + step + props.tabs.length) % props.tabs.length]
  emit('update:modelValue', next.id)
  e.currentTarget.parentElement.querySelectorAll('[role=tab]')[props.tabs.indexOf(next)]?.focus()
}
</script>

<template>
  <div class="tabs" role="tablist" :aria-label="label">
    <button
      v-for="(tab, i) in tabs"
      :key="tab.id"
      role="tab"
      type="button"
      :id="`tab-${tab.id}`"
      :aria-selected="modelValue === tab.id"
      :tabindex="modelValue === tab.id ? 0 : -1"
      :class="['tab', { active: modelValue === tab.id }]"
      @click="emit('update:modelValue', tab.id)"
      @keydown="onKeydown($event, i)"
    >
      {{ tab.label }}
      <span v-if="tab.count !== undefined" class="count">{{ tab.count }}</span>
    </button>
  </div>
</template>

<style scoped>
.tabs {
  display: flex;
  gap: var(--space-1);
  border-bottom: 2px solid var(--c-line);
  overflow-x: auto;
}
.tab {
  position: relative;
  background: transparent;
  border: none;
  padding: var(--space-3) var(--space-4);
  font-weight: 600;
  color: var(--c-ink-soft);
  cursor: pointer;
  white-space: nowrap;
  border-radius: var(--radius-paper) var(--radius-paper) 0 0;
}
.tab.active {
  color: var(--c-ink);
  background: var(--c-paper);
  box-shadow: inset 0 -3px 0 var(--c-ink);
}
.count {
  display: inline-block;
  margin-left: 6px;
  min-width: 22px;
  padding: 0 6px;
  border-radius: var(--radius-pill);
  background: var(--c-partition-soft);
  font-size: 0.75rem;
}
</style>
