<script setup>
import { ref, computed, onMounted } from 'vue'
import AppTabs from '@/components/ui/AppTabs.vue'
import AppModal from '@/components/ui/AppModal.vue'
import AppButton from '@/components/ui/AppButton.vue'
import AppBadge from '@/components/ui/AppBadge.vue'
import StateError from '@/components/ui/StateError.vue'
import StateEmpty from '@/components/ui/StateEmpty.vue'
import ProjectForm from '@/components/admin/ProjectForm.vue'
import { useProjects } from '@/composables/useProjects'
import { useMembers } from '@/composables/useMembers'

const { projects, loading, error, fetchProjects, createProject, deleteProject } = useProjects()
const { members, fetchMembers, getMemberById } = useMembers()

onMounted(() => {
  fetchProjects({ force: true })
  fetchMembers()
})

// State tab (Modul 4): satu variabel menentukan panel yang tampil, tanpa pindah URL
const currentTab = ref('list')
const tabs = computed(() => [
  { id: 'list', label: 'Daftar proyek', count: projects.value.length },
  { id: 'create', label: 'Tambah proyek' },
])

const notice = ref(null) // { tone, text }
const formRef = ref(null)
const saving = ref(false)

async function handleCreate(payload) {
  saving.value = true
  notice.value = null
  try {
    const created = await createProject(payload)
    formRef.value.reset()
    currentTab.value = 'list'
    notice.value = { tone: 'led', text: `“${created.title}” tersimpan di server.` }
  } catch (err) {
    notice.value = { tone: 'alert', text: `Gagal menyimpan: ${err.message}` }
  } finally {
    saving.value = false
  }
}

// Konfirmasi aksi destruktif sebelum DELETE
const target = ref(null)
const deleting = ref(false)
async function confirmDelete() {
  deleting.value = true
  try {
    await deleteProject(target.value.id)
    notice.value = { tone: 'led', text: `“${target.value.title}” sudah dihapus.` }
    target.value = null
  } catch (err) {
    notice.value = { tone: 'alert', text: `Gagal menghapus: ${err.message}` }
    target.value = null
  } finally {
    deleting.value = false
  }
}
</script>

<template>
  <header class="head">
    <h1>Kelola proyek</h1>
    <p class="muted">Perubahan di sini langsung tersimpan ke server dan tampil di web publik.</p>
  </header>

  <AppTabs v-model="currentTab" :tabs="tabs" label="Kelola proyek" />

  <p v-if="notice" :class="['notice', notice.tone]" role="status">
    {{ notice.text }}
    <button type="button" class="close" aria-label="Tutup pemberitahuan" @click="notice = null">×</button>
  </p>

  <section v-if="currentTab === 'list'" class="panel" role="tabpanel" aria-labelledby="tab-list">
    <div v-if="loading" class="rows">
      <div v-for="n in 4" :key="n" class="skeleton" style="height: 64px"></div>
    </div>
    <StateError v-else-if="error" :message="error.message" @retry="fetchProjects({ force: true })" />
    <StateEmpty v-else-if="projects.length === 0" title="Belum ada proyek" message="Mulai dengan menambah proyek pertama.">
      <template #actions>
        <AppButton @click="currentTab = 'create'">Tambah proyek</AppButton>
      </template>
    </StateEmpty>
    <ul v-else class="rows">
      <li v-for="p in projects" :key="p.id" class="row">
        <div>
          <p class="title">{{ p.title }}</p>
          <p class="muted small">
            {{ getMemberById(p.memberId)?.name || 'Tanpa pemilik' }}, {{ p.category }}, {{ p.year }}
          </p>
        </div>
        <AppBadge v-if="p.isDummy" tone="note">Contoh</AppBadge>
        <AppButton size="sm" variant="secondary" :to="{ name: 'project-detail', params: { id: p.id } }">
          Lihat
        </AppButton>
        <AppButton size="sm" variant="danger" @click="target = p">Hapus</AppButton>
      </li>
    </ul>
  </section>

  <section v-else class="panel" role="tabpanel" aria-labelledby="tab-create">
    <ProjectForm ref="formRef" :members="members" :saving="saving" @submit="handleCreate" />
  </section>

  <AppModal
    :open="!!target"
    title="Hapus proyek ini?"
    confirm-text="Ya, hapus proyek"
    tone="danger"
    :loading="deleting"
    @confirm="confirmDelete"
    @close="target = null"
  >
    <p>
      <strong>{{ target?.title }}</strong> akan dihapus dari server dan hilang dari web publik. Tindakan ini
      tidak bisa dibatalkan.
    </p>
  </AppModal>
</template>

<style scoped>
.head h1 {
  font-size: var(--fs-2xl);
  margin-bottom: var(--space-2);
}
.head {
  margin-bottom: var(--space-6);
}
.panel {
  padding-top: var(--space-6);
}
.rows {
  display: grid;
  gap: var(--space-3);
  list-style: none;
  padding: 0;
  margin: 0;
}
.row {
  display: grid;
  grid-template-columns: 1fr auto auto auto;
  gap: var(--space-3);
  align-items: center;
  padding: var(--space-4) var(--space-5);
  background: var(--c-paper);
  box-shadow: var(--shadow-paper);
}
.title {
  font-weight: 600;
  margin: 0;
}
.small {
  font-size: var(--fs-sm);
  margin: 0;
}
.notice {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin: var(--space-5) 0 0;
  padding: var(--space-3) var(--space-4);
  border-left: 4px solid;
}
.notice.led {
  background: var(--c-led-soft);
  border-color: var(--c-led);
}
.notice.alert {
  background: var(--c-alert-soft);
  border-color: var(--c-alert);
}
.close {
  border: none;
  background: transparent;
  font-size: 1.3rem;
  cursor: pointer;
}
@media (max-width: 640px) {
  .row {
    grid-template-columns: 1fr auto;
  }
}
</style>
