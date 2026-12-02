<script setup>
import AppButton from './AppButton.vue'

defineProps({
  title: { type: String, default: 'Data belum bisa dimuat' },
  message: { type: String, default: 'Terjadi gangguan saat menghubungi server.' },
  retrying: { type: Boolean, default: false },
})
defineEmits(['retry'])
</script>

<template>
  <div class="state-error" role="alert">
    <svg class="icon" viewBox="0 0 48 48" aria-hidden="true">
      <rect x="6" y="10" width="36" height="24" rx="3" fill="none" stroke="currentColor" stroke-width="3" />
      <path d="M18 40h12M24 34v6" stroke="currentColor" stroke-width="3" />
      <path d="M19 17l10 10M29 17L19 27" stroke="currentColor" stroke-width="3" stroke-linecap="round" />
    </svg>
    <div>
      <p class="label mono">Koneksi gagal</p>
      <h3>{{ title }}</h3>
      <p class="muted">{{ message }}</p>
      <AppButton variant="secondary" size="sm" :loading="retrying" @click="$emit('retry')">
        Coba lagi
      </AppButton>
    </div>
  </div>
</template>

<style scoped>
.state-error {
  display: flex;
  gap: var(--space-6);
  align-items: flex-start;
  padding: var(--space-8);
  background: var(--c-alert-soft);
  border-left: 6px solid var(--c-alert);
  border-radius: var(--radius-paper);
}
.icon {
  width: 48px;
  flex-shrink: 0;
  color: var(--c-alert);
}
.label {
  color: var(--c-alert);
  font-size: var(--fs-sm);
  margin-bottom: var(--space-2);
}
@media (max-width: 520px) {
  .state-error {
    flex-direction: column;
  }
}
</style>
