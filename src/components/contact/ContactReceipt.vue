<script setup>
import { formatDateTime } from '@/utils/format'
defineProps({ message: { type: Object, required: true } })
</script>

<template>
  <div class="receipt">
    <p class="muted">Nomor surat</p>
    <p class="ref mono">{{ message.refNo }}</p>
    <dl>
      <div><dt>Pengirim</dt><dd>{{ message.name }}</dd></div>
      <div><dt>Balasan ke</dt><dd>{{ message.email }}</dd></div>
      <div><dt>Keperluan</dt><dd>{{ message.topic }}</dd></div>
      <div><dt>Diterima</dt><dd>{{ formatDateTime(message.createdAt) }}</dd></div>
    </dl>
    <p class="muted small">Simpan nomor surat ini. Kami biasanya membalas dalam 2 hari kerja.</p>
  </div>
</template>

<style scoped>
.ref {
  font-size: var(--fs-lg);
  padding: var(--space-3) var(--space-4);
  background: var(--c-note-soft);
  border: 2px dashed var(--c-ink);
  text-align: center;
  margin-bottom: var(--space-5);
}
dl {
  display: grid;
  gap: var(--space-2);
  margin: 0 0 var(--space-4);
}
dl div {
  display: grid;
  grid-template-columns: 110px 1fr;
}
dt {
  color: var(--c-ink-soft);
}
dd {
  margin: 0;
  font-weight: 600;
  overflow-wrap: anywhere;
}
.small {
  font-size: var(--fs-sm);
  margin: 0;
}
</style>
