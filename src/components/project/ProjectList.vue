<script setup>
// STUB: diganti dengan versi asli dari issue Toggle tampilan (#16).
defineProps({
  projects: { type: Array, required: true },
  getMember: { type: Function, default: null },
})
defineEmits(['open'])
</script>

<template>
  <p class="muted">Tampilan daftar akan tersedia setelah issue #16 selesai.</p>
</template>
