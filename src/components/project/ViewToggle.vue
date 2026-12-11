<script setup>
// STUB: diganti dengan versi asli dari issue Toggle tampilan (#16).
defineProps({ modelValue: { type: String, required: true } })
defineEmits(['update:modelValue'])
</script>

<template>
  <p class="muted">Tampilan: {{ modelValue }}</p>
</template>
