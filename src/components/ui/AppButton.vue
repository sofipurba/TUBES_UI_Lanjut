<script setup>
import { computed } from 'vue'
import { RouterLink } from 'vue-router'

const props = defineProps({
  variant: {
    type: String,
    default: 'primary',
    validator: (v) => ['primary', 'secondary', 'ghost', 'danger'].includes(v),
  },
  size: { type: String, default: 'md', validator: (v) => ['sm', 'md'].includes(v) },
  to: { type: [String, Object], default: null },
  href: { type: String, default: null },
  type: { type: String, default: 'button' },
  loading: { type: Boolean, default: false },
  disabled: { type: Boolean, default: false },
  block: { type: Boolean, default: false },
})

defineEmits(['click'])

// Dynamic component: satu komponen tombol bisa menjadi <RouterLink>, <a>, atau <button>
const tag = computed(() => (props.to ? RouterLink : props.href ? 'a' : 'button'))
const isDisabled = computed(() => props.disabled || props.loading)
</script>

<template>
  <component
    :is="tag"
    :to="to || undefined"
    :href="href || undefined"
    :type="tag === 'button' ? type : undefined"
    :disabled="tag === 'button' ? isDisabled : undefined"
    :aria-busy="loading || undefined"
    :class="['btn', `btn-${variant}`, `btn-${size}`, { 'btn-block': block, 'is-loading': loading }]"
    @click="!isDisabled && $emit('click', $event)"
  >
    <span v-if="loading" class="btn-spinner" aria-hidden="true"></span>
    <slot />
  </component>
</template>

<style scoped>
.btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: var(--space-2);
  border: 2px solid transparent;
  border-radius: var(--radius-device);
  font-weight: 600;
  text-decoration: none;
  cursor: pointer;
  transition:
    transform 0.15s ease,
    background-color 0.2s ease,
    box-shadow 0.2s ease;
  white-space: nowrap;
}
.btn-md {
  padding: 11px 20px;
}
.btn-sm {
  padding: 6px 12px;
  font-size: var(--fs-sm);
}
.btn-block {
  width: 100%;
}
.btn:not(:disabled):hover {
  transform: translateY(-1px);
}
.btn:not(:disabled):active {
  transform: translateY(1px);
}
.btn:disabled {
  opacity: 0.55;
  cursor: not-allowed;
}
.btn-primary {
  background: var(--c-ink);
  color: var(--c-floor);
  box-shadow: 0 3px 0 var(--c-note);
}
.btn-secondary {
  background: var(--c-paper);
  border-color: var(--c-ink);
  color: var(--c-ink);
}
.btn-ghost {
  background: transparent;
  color: var(--c-ink);
  text-decoration: underline;
  text-underline-offset: 4px;
  padding-inline: 4px;
}
.btn-danger {
  background: var(--c-alert);
  color: var(--c-on-accent);
}
.btn-spinner {
  width: 14px;
  height: 14px;
  border: 2px solid currentColor;
  border-right-color: transparent;
  border-radius: 50%;
  animation: spin 0.7s linear infinite;
}
@keyframes spin {
  to {
    transform: rotate(360deg);
  }
}
</style>
