<script setup>
defineProps({ modelValue: { type: String, required: true } })
const emit = defineEmits(['update:modelValue'])
const views = [
  { id: 'grid', label: 'Tampilan map' },
  { id: 'list', label: 'Tampilan daftar' },
]
</script>

<template>
  <div class="toggle" role="group" aria-label="Pilih tampilan">
    <button
      v-for="v in views"
      :key="v.id"
      type="button"
      :class="{ active: modelValue === v.id }"
      :aria-pressed="modelValue === v.id"
      :title="v.label"
      @click="emit('update:modelValue', v.id)"
    >
      <svg viewBox="0 0 20 20" aria-hidden="true">
        <g v-if="v.id === 'grid'" fill="currentColor">
          <rect x="2" y="2" width="7" height="7" /><rect x="11" y="2" width="7" height="7" />
          <rect x="2" y="11" width="7" height="7" /><rect x="11" y="11" width="7" height="7" />
        </g>
        <g v-else fill="currentColor">
          <rect x="2" y="3" width="16" height="3" /><rect x="2" y="9" width="16" height="3" />
          <rect x="2" y="15" width="16" height="3" />
        </g>
      </svg>
      <span class="visually-hidden">{{ v.label }}</span>
    </button>
  </div>
</template>

<style scoped>
.toggle {
  display: inline-flex;
  border: 1.5px solid var(--c-line);
  border-radius: var(--radius-device);
  overflow: hidden;
}
button {
  width: 42px;
  height: 42px;
  display: grid;
  place-items: center;
  border: none;
  background: var(--c-paper);
  cursor: pointer;
  color: var(--c-ink-soft);
}
button svg {
  width: 18px;
}
button.active {
  background: var(--c-ink);
  color: var(--c-floor);
}
</style>
