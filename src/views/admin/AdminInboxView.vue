<script setup>
import { ref, onMounted } from 'vue'
import AppButton from '@/components/ui/AppButton.vue'
import AppModal from '@/components/ui/AppModal.vue'
import StateError from '@/components/ui/StateError.vue'
import StateEmpty from '@/components/ui/StateEmpty.vue'
import { useMessages } from '@/composables/useMessages'
import { formatDateTime } from '@/utils/format'

const { messages, loading, error, fetchMessages, deleteMessage } = useMessages()
onMounted(fetchMessages)

const openId = ref(null)
const target = ref(null)
const deleting = ref(false)

async function confirmDelete() {
  deleting.value = true
  try {
    await deleteMessage(target.value.id)
  } finally {
    deleting.value = false
    target.value = null
  }
}
</script>

<template>
  <header class="head">
    <h1>Kotak masuk</h1>
    <AppButton variant="secondary" size="sm" :loading="loading" @click="fetchMessages">Muat ulang</AppButton>
  </header>

  <div v-if="loading && messages.length === 0" class="list">
    <div v-for="n in 3" :key="n" class="skeleton" style="height: 72px"></div>
  </div>
  <StateError v-else-if="error" :message="error.message" @retry="fetchMessages" />
  <StateEmpty
    v-else-if="messages.length === 0"
    title="Kotak masuk kosong"
    message="Pesan dari form resepsionis akan muncul di sini."
  />
  <ul v-else class="list">
    <li v-for="m in messages" :key="m.id" class="msg">
      <button type="button" class="msg-head" :aria-expanded="openId === m.id" @click="openId = openId === m.id ? null : m.id">
        <span class="mono ref">{{ m.refNo }}</span>
        <span class="who">{{ m.name }} <span class="muted">({{ m.topic }})</span></span>
        <span class="muted when">{{ formatDateTime(m.createdAt) }}</span>
      </button>
      <div v-if="openId === m.id" class="msg-body">
        <p>{{ m.message }}</p>
        <div class="msg-actions">
          <AppButton size="sm" :href="`mailto:${m.email}`">Balas lewat email</AppButton>
          <AppButton size="sm" variant="danger" @click="target = m">Hapus</AppButton>
        </div>
      </div>
    </li>
  </ul>

  <AppModal
    :open="!!target"
    title="Hapus pesan ini?"
    confirm-text="Ya, hapus pesan"
    tone="danger"
    :loading="deleting"
    @confirm="confirmDelete"
    @close="target = null"
  >
    <p>Pesan dari {{ target?.name }} akan dihapus permanen dari server.</p>
  </AppModal>
</template>

<style scoped>
.head {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: var(--space-6);
}
.head h1 {
  font-size: var(--fs-2xl);
  margin: 0;
}
.list {
  display: grid;
  gap: var(--space-3);
  list-style: none;
  padding: 0;
  margin: 0;
}
.msg {
  background: var(--c-paper);
  box-shadow: var(--shadow-paper);
}
.msg-head {
  width: 100%;
  display: grid;
  grid-template-columns: 140px 1fr auto;
  gap: var(--space-4);
  align-items: center;
  padding: var(--space-4) var(--space-5);
  border: none;
  background: transparent;
  text-align: left;
  cursor: pointer;
}
.ref {
  font-size: var(--fs-sm);
}
.when {
  font-size: var(--fs-sm);
}
.msg-body {
  padding: 0 var(--space-5) var(--space-5);
  border-top: 1px dashed var(--c-line);
}
.msg-body p {
  margin-top: var(--space-4);
}
.msg-actions {
  display: flex;
  gap: var(--space-3);
}
@media (max-width: 640px) {
  .msg-head {
    grid-template-columns: 1fr;
    gap: var(--space-1);
  }
}
</style>
