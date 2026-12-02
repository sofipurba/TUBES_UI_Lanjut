<script setup>
import { ref, watch, nextTick, onUnmounted } from 'vue'
import AppButton from './AppButton.vue'

const props = defineProps({
  open: { type: Boolean, default: false },
  title: { type: String, required: true },
  confirmText: { type: String, default: 'Ya, lanjutkan' },
  cancelText: { type: String, default: 'Batal' },
  tone: { type: String, default: 'default', validator: (v) => ['default', 'danger'].includes(v) },
  loading: { type: Boolean, default: false },
})

const emit = defineEmits(['confirm', 'close'])
const dialogRef = ref(null)
let lastFocused = null

function onKeydown(e) {
  if (e.key === 'Escape' && !props.loading) emit('close')
}

// Saat modal dibuka: simpan fokus terakhir, pindahkan fokus ke dialog, dengarkan tombol Esc
watch(
  () => props.open,
  async (isOpen) => {
    if (isOpen) {
      lastFocused = document.activeElement
      document.addEventListener('keydown', onKeydown)
      await nextTick()
      dialogRef.value?.focus()
    } else {
      document.removeEventListener('keydown', onKeydown)
      lastFocused?.focus?.()
    }
  },
)
onUnmounted(() => document.removeEventListener('keydown', onKeydown))
</script>

<template>
  <Teleport to="body">
    <Transition name="modal-fade">
      <div v-if="open" class="modal-overlay" @click.self="!loading && emit('close')">
        <div
          ref="dialogRef"
          class="modal"
          role="dialog"
          aria-modal="true"
          :aria-labelledby="'modal-title'"
          tabindex="-1"
        >
          <h2 id="modal-title" class="modal-title">{{ title }}</h2>
          <div class="modal-body">
            <slot />
          </div>
          <div class="modal-footer">
            <!-- Named slot footer: halaman pemanggil boleh mengganti tombol bawaan -->
            <slot name="footer">
              <AppButton variant="secondary" :disabled="loading" @click="emit('close')">
                {{ cancelText }}
              </AppButton>
              <AppButton
                :variant="tone === 'danger' ? 'danger' : 'primary'"
                :loading="loading"
                @click="emit('confirm')"
              >
                {{ confirmText }}
              </AppButton>
            </slot>
          </div>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<style scoped>
.modal-overlay {
  position: fixed;
  inset: 0;
  z-index: 9999;
  display: grid;
  place-items: center;
  padding: var(--space-6);
  background: rgba(22, 29, 46, 0.45);
  backdrop-filter: blur(8px);
}
.modal {
  width: min(480px, 100%);
  max-height: calc(100vh - 48px);
  overflow-y: auto;
  background: var(--c-paper);
  border-top: 6px solid var(--c-note);
  border-radius: var(--radius-paper);
  padding: var(--space-8);
  box-shadow: var(--shadow-lift);
}
.modal:focus {
  outline: none;
}
.modal-title {
  font-size: var(--fs-lg);
}
.modal-footer {
  display: flex;
  justify-content: flex-end;
  flex-wrap: wrap;
  gap: var(--space-3);
  margin-top: var(--space-6);
}
.modal-fade-enter-active,
.modal-fade-leave-active {
  transition: opacity 0.2s ease;
}
.modal-fade-enter-active .modal,
.modal-fade-leave-active .modal {
  transition: transform 0.25s ease;
}
.modal-fade-enter-from,
.modal-fade-leave-to {
  opacity: 0;
}
.modal-fade-enter-from .modal {
  transform: translateY(16px);
}
</style>
