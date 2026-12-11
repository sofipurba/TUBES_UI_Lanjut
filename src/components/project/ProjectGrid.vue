<script setup>
// STUB: diganti dengan versi asli dari issue Arsip proyek (#13).
defineProps({
  projects: { type: Array, default: () => [] },
  getMember: { type: Function, default: null },
})
defineEmits(['open'])
</script>

<template>
  <p class="muted">Proyek pilihan akan tampil setelah issue Arsip proyek selesai.</p>
</template>
