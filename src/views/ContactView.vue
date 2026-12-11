<script setup>
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import ContactForm from '@/components/contact/ContactForm.vue'
import ContactReceipt from '@/components/contact/ContactReceipt.vue'
import AppModal from '@/components/ui/AppModal.vue'
import AppButton from '@/components/ui/AppButton.vue'
import { useMessages } from '@/composables/useMessages'
import { useMembers } from '@/composables/useMembers'
import { site } from '@/config/site'

const router = useRouter()
const { sendMessage } = useMessages()
const { members, fetchMembers } = useMembers()
onMounted(() => fetchMembers())

const formRef = ref(null)
const sending = ref(false)
const serverError = ref('')
const sentMessage = ref(null)

// POST /messages — loading, error, dan sukses ditangani di sini
async function handleSubmit(payload) {
  sending.value = true
  serverError.value = ''
  try {
    sentMessage.value = await sendMessage(payload)
    formRef.value.reset()
  } catch (err) {
    serverError.value = err.message
  } finally {
    sending.value = false
  }
}

function closeReceipt(target) {
  sentMessage.value = null
  if (target) router.push(target)
}
</script>

<template>
  <section class="section container layout">
    <div class="desk-info">
      <h1>Resepsionis</h1>
      <p class="lead">
        Tinggalkan pesan untuk tim. Setiap pesan yang masuk mendapat nomor surat sebagai tanda sudah kami
        terima.
      </p>
      <dl class="contact-list">
        <div>
          <dt>Email tim</dt>
          <dd><a :href="`mailto:${site.email}`">{{ site.email }}</a></dd>
        </div>
        <div v-for="m in members" :key="m.id">
          <dt>{{ m.name }}</dt>
          <dd>
            <a :href="m.linkedin" target="_blank" rel="noopener">LinkedIn</a>
            <a :href="m.github" target="_blank" rel="noopener">GitHub</a>
          </dd>
        </div>
      </dl>
    </div>

    <ContactForm
      ref="formRef"
      :sending="sending"
      :server-error="serverError"
      @submit="handleSubmit"
      @cancel="router.push('/')"
    />

    <AppModal :open="!!sentMessage" title="Pesan terkirim" @close="closeReceipt()">
      <ContactReceipt v-if="sentMessage" :message="sentMessage" />
      <template #footer>
        <AppButton variant="secondary" @click="closeReceipt()">Tulis pesan lain</AppButton>
        <AppButton @click="closeReceipt('/proyek')">Lihat arsip proyek</AppButton>
      </template>
    </AppModal>
  </section>
</template>

<style scoped>
.layout {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1.2fr);
  gap: var(--space-12);
  align-items: start;
}
.contact-list {
  display: grid;
  gap: var(--space-4);
  margin: var(--space-8) 0 0;
}
.contact-list dt {
  font-size: var(--fs-sm);
  color: var(--c-ink-soft);
}
.contact-list dd {
  margin: 0;
  display: flex;
  gap: var(--space-4);
  font-weight: 600;
}
@media (max-width: 860px) {
  .layout {
    grid-template-columns: 1fr;
  }
}
</style>
