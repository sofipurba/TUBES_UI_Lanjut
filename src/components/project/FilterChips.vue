<script setup>
/**
 * Deretan tombol filter yang bisa dipakai ulang (kategori, anggota, dll).
 * options: [{ value, label, count? }]
 */
defineProps({
  modelValue: { type: [String, Number], required: true },
  options: { type: Array, required: true },
  label: { type: String, required: true },
})
const emit = defineEmits(['update:modelValue'])
</script>

<template>
  <div class="chips" role="group" :aria-label="label">
    <span class="chips-label">{{ label }}</span>
    <button
      v-for="opt in options"
      :key="opt.value"
      type="button"
      :class="['chip', { active: modelValue === opt.value }]"
      :aria-pressed="modelValue === opt.value"
      @click="emit('update:modelValue', opt.value)"
    >
      {{ opt.label }}
      <span v-if="opt.count !== undefined" class="count">{{ opt.count }}</span>
    </button>
  </div>
</template>

<style scoped>
.chips {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: var(--space-2);
}
.chips-label {
  font-size: var(--fs-sm);
  font-weight: 600;
  color: var(--c-ink-soft);
  margin-right: var(--space-2);
}
.chip {
  padding: 6px 14px;
  border: 1.5px solid var(--c-line);
  border-radius: var(--radius-pill);
  background: var(--c-paper);
  cursor: pointer;
  font-size: var(--fs-sm);
  font-weight: 500;
  transition: background-color 0.15s ease, border-color 0.15s ease;
}
.chip:hover {
  border-color: var(--c-ink-soft);
}
.chip.active {
  background: var(--c-ink);
  border-color: var(--c-ink);
  color: var(--c-floor);
}
.count {
  margin-left: 4px;
  opacity: 0.7;
  font-size: 0.75rem;
}
</style>
