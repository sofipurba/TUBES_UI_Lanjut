<script setup>
import { useTheme } from '@/composables/useTheme'
const { theme, toggleTheme } = useTheme()
</script>

<template>
  <button
    class="lamp"
    type="button"
    :aria-pressed="theme === 'dark'"
    :title="theme === 'dark' ? 'Nyalakan lampu' : 'Matikan lampu'"
    @click="toggleTheme"
  >
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M8 3h8l3 7H5z" :fill="theme === 'dark' ? 'none' : 'var(--c-note)'" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round" />
      <path d="M12 10v6M9 21h6M12 16v5" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" />
    </svg>
    <span class="visually-hidden">{{ theme === 'dark' ? 'Nyalakan lampu' : 'Matikan lampu' }}</span>
  </button>
</template>

<style scoped>
.lamp {
  width: 40px;
  height: 40px;
  display: grid;
  place-items: center;
  border: 1.5px solid var(--c-line);
  border-radius: var(--radius-device);
  background: transparent;
  cursor: pointer;
  color: var(--c-ink);
}
.lamp svg {
  width: 22px;
}
.lamp:hover {
  background: var(--c-partition-soft);
}
</style>
