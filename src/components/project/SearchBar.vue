<script setup>
/** Two-way binding di tingkat komponen: induk memakai v-model="query" (Modul 3). */
defineProps({
  modelValue: { type: String, default: '' },
  placeholder: { type: String, default: 'Cari judul, teknologi, atau kategori' },
  label: { type: String, default: 'Cari proyek' },
})
const emit = defineEmits(['update:modelValue'])
</script>

<template>
  <div class="search">
    <label for="search-input" class="visually-hidden">{{ label }}</label>
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <circle cx="11" cy="11" r="7" fill="none" stroke="currentColor" stroke-width="2" />
      <path d="M16.5 16.5L21 21" stroke="currentColor" stroke-width="2" stroke-linecap="round" />
    </svg>
    <input
      id="search-input"
      type="search"
      :value="modelValue"
      :placeholder="placeholder"
      autocomplete="off"
      @input="emit('update:modelValue', $event.target.value)"
    />
    <button
      v-if="modelValue"
      type="button"
      class="clear"
      aria-label="Hapus kata kunci"
      @click="emit('update:modelValue', '')"
    >
      ×
    </button>
  </div>
</template>

<style scoped>
.search {
  position: relative;
  display: flex;
  align-items: center;
}
svg {
  position: absolute;
  left: 14px;
  width: 20px;
  color: var(--c-ink-soft);
  pointer-events: none;
}
input {
  width: 100%;
  padding: 12px 44px;
  border: 1.5px solid var(--c-line);
  border-radius: var(--radius-device);
  background: var(--c-paper);
}
input:focus {
  outline: none;
  border-color: var(--c-partition);
  box-shadow: 0 0 0 3px var(--c-partition-soft);
}
input::-webkit-search-cancel-button {
  display: none;
}
.clear {
  position: absolute;
  right: 8px;
  width: 30px;
  height: 30px;
  border: none;
  border-radius: 50%;
  background: var(--c-partition-soft);
  cursor: pointer;
  font-size: 1.1rem;
  line-height: 1;
}
</style>
