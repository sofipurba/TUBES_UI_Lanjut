<script setup>
import { reactive, ref, computed } from 'vue'
import AppButton from '@/components/ui/AppButton.vue'
import AppModal from '@/components/ui/AppModal.vue'
import { validateContact, isValid } from '@/utils/validation'

/**
 * Form kontak (Modul 5): validasi per kolom, data yang benar tidak hilang saat ada galat,
 * dan konfirmasi sebelum membuang isian. Pengiriman ke server diserahkan ke induk lewat emit.
 */
defineProps({
  sending: { type: Boolean, default: false },
  serverError: { type: String, default: '' },
})
const emit = defineEmits(['submit', 'cancel'])

const topics = ['Kolaborasi proyek', 'Tawaran magang / kerja', 'Pertanyaan tentang proyek', 'Lainnya']
const emptyForm = { name: '', email: '', topic: '', message: '' }
const form = reactive({ ...emptyForm })
const errors = ref({})
const submitted = ref(false)
const confirmDiscard = ref(false)

const isDirty = computed(() => Object.values(form).some((v) => String(v).trim() !== ''))
const messageLength = computed(() => form.message.trim().length)

// Setelah percobaan kirim pertama, galat diperbarui langsung saat pengguna mengetik
function revalidate(field) {
  if (!submitted.value) return
  const all = validateContact(form)
  errors.value = { ...errors.value, [field]: all[field] }
  if (!all[field]) delete errors.value[field]
}

function onSubmit() {
  submitted.value = true
  errors.value = validateContact(form)
  if (!isValid(errors.value)) {
    // Fokus ke kolom pertama yang bermasalah
    const first = Object.keys(errors.value)[0]
    document.getElementById(`contact-${first}`)?.focus()
    return
  }
  emit('submit', {
    name: form.name.trim(),
    email: form.email.trim(),
    topic: form.topic,
    message: form.message.trim(),
  })
}

function onCancel() {
  if (isDirty.value) confirmDiscard.value = true
  else emit('cancel')
}

function reset() {
  Object.assign(form, emptyForm) // tidak mengganti objek agar reaktivitas tetap terjaga
  errors.value = {}
  submitted.value = false
}

function discard() {
  reset()
  confirmDiscard.value = false
  emit('cancel')
}

defineExpose({ reset })
</script>

<template>
  <form class="memo" novalidate @submit.prevent="onSubmit">
    <div class="memo-head">
      <span class="mono">MEMO</span>
      <span class="muted">Untuk: Tim Kubikel</span>
    </div>

    <div :class="['field', { 'has-error': errors.name }]">
      <label for="contact-name">Nama</label>
      <input
        id="contact-name"
        v-model="form.name"
        type="text"
        autocomplete="name"
        :aria-invalid="!!errors.name"
        :aria-describedby="errors.name ? 'err-name' : undefined"
        @input="revalidate('name')"
      />
      <p v-if="errors.name" id="err-name" class="field-error">{{ errors.name }}</p>
    </div>

    <div :class="['field', { 'has-error': errors.email }]">
      <label for="contact-email">Email</label>
      <input
        id="contact-email"
        v-model="form.email"
        type="email"
        autocomplete="email"
        placeholder="nama@domain.com"
        :aria-invalid="!!errors.email"
        :aria-describedby="errors.email ? 'err-email' : undefined"
        @input="revalidate('email')"
      />
      <p v-if="errors.email" id="err-email" class="field-error">{{ errors.email }}</p>
    </div>

    <div :class="['field', { 'has-error': errors.topic }]">
      <label for="contact-topic">Keperluan</label>
      <select
        id="contact-topic"
        v-model="form.topic"
        :aria-invalid="!!errors.topic"
        @change="revalidate('topic')"
      >
        <option value="" disabled>Pilih keperluan</option>
        <option v-for="t in topics" :key="t" :value="t">{{ t }}</option>
      </select>
      <p v-if="errors.topic" class="field-error">{{ errors.topic }}</p>
    </div>

    <div :class="['field', { 'has-error': errors.message }]">
      <label for="contact-message">Pesan</label>
      <textarea
        id="contact-message"
        v-model="form.message"
        rows="5"
        :aria-invalid="!!errors.message"
        aria-describedby="hint-message"
        @input="revalidate('message')"
      ></textarea>
      <p v-if="errors.message" class="field-error">{{ errors.message }}</p>
      <p v-else id="hint-message" class="field-hint">{{ messageLength }} karakter, minimal 20.</p>
    </div>

    <p v-if="serverError" class="server-error" role="alert">
      {{ serverError }} Isian kamu tetap tersimpan, silakan kirim ulang.
    </p>

    <div class="actions">
      <AppButton variant="ghost" :disabled="sending" @click="onCancel">Batal</AppButton>
      <AppButton type="submit" :loading="sending">
        {{ sending ? 'Mengirim pesan…' : 'Kirim pesan' }}
      </AppButton>
    </div>

    <AppModal
      :open="confirmDiscard"
      title="Buang pesan yang sudah ditulis?"
      confirm-text="Ya, buang pesan"
      cancel-text="Lanjut menulis"
      tone="danger"
      @confirm="discard"
      @close="confirmDiscard = false"
    >
      <p>Isian di form akan dihapus dan tidak bisa dikembalikan.</p>
    </AppModal>
  </form>
</template>

<style scoped>
.memo {
  display: grid;
  gap: var(--space-5);
  padding: var(--space-8);
  background:
    repeating-linear-gradient(180deg, transparent 0 31px, var(--c-partition-soft) 31px 32px),
    var(--c-paper);
  border-top: 8px solid var(--c-ink);
  box-shadow: var(--shadow-paper);
}
.memo-head {
  display: flex;
  justify-content: space-between;
  padding-bottom: var(--space-3);
  border-bottom: 2px solid var(--c-ink);
  font-size: var(--fs-sm);
}
.server-error {
  margin: 0;
  padding: var(--space-3) var(--space-4);
  background: var(--c-alert-soft);
  color: var(--c-alert);
  border-left: 4px solid var(--c-alert);
}
.actions {
  display: flex;
  justify-content: flex-end;
  gap: var(--space-3);
}
</style>
