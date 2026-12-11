<script setup>
import { ref, computed, onMounted, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import SearchBar from '@/components/project/SearchBar.vue'
import FilterChips from '@/components/project/FilterChips.vue'
import ViewToggle from '@/components/project/ViewToggle.vue'
import ProjectGrid from '@/components/project/ProjectGrid.vue'
import ProjectList from '@/components/project/ProjectList.vue'
import ProjectCardSkeleton from '@/components/project/ProjectCardSkeleton.vue'
import AppButton from '@/components/ui/AppButton.vue'
import StateError from '@/components/ui/StateError.vue'
import StateEmpty from '@/components/ui/StateEmpty.vue'
import { useProjects } from '@/composables/useProjects'
import { useMembers } from '@/composables/useMembers'
import { filterProjects, sortProjects } from '@/utils/filterProjects'

const route = useRoute()
const router = useRouter()
const { projects, categories, loading, loaded, error, fetchProjects } = useProjects()
const { members, fetchMembers, getMemberById } = useMembers()

// State filter. Nilai awal anggota boleh datang dari URL (?anggota=1) agar bisa dibagikan.
const query = ref('')
const category = ref('Semua')
const memberId = ref(route.query.anggota ? String(route.query.anggota) : 'all')
const order = ref('newest')
const view = ref('grid')

onMounted(() => {
  fetchProjects()
  fetchMembers()
})

// Sinkronkan filter anggota ke URL tanpa menambah riwayat browser
watch(memberId, (id) => {
  router.replace({ query: id === 'all' ? {} : { anggota: id } })
})

const memberOptions = computed(() => [
  { value: 'all', label: 'Semua' },
  ...members.value.map((m) => ({ value: String(m.id), label: m.name })),
])
const categoryOptions = computed(() => [
  { value: 'Semua', label: 'Semua' },
  ...categories.value.map((c) => ({ value: c, label: c })),
])

// Derived state: hasil filter dihitung ulang otomatis setiap kali salah satu filter berubah
const results = computed(() =>
  sortProjects(
    filterProjects(projects.value, {
      query: query.value,
      category: category.value,
      memberId: memberId.value,
    }),
    order.value,
  ),
)

const isFiltered = computed(
  () => query.value !== '' || category.value !== 'Semua' || memberId.value !== 'all',
)

function resetFilters() {
  query.value = ''
  category.value = 'Semua'
  memberId.value = 'all'
}

// Dynamic component: komponen tampilan berganti sesuai pilihan pengguna
const viewComponent = computed(() => (view.value === 'grid' ? ProjectGrid : ProjectList))

const openProject = (id) => router.push({ name: 'project-detail', params: { id } })
</script>

<template>
  <section class="section container">
    <header class="intro">
      <h1>Arsip proyek</h1>
      <p class="lead">Semua proyek tim disimpan di lemari ini. Saring berdasarkan pemilik atau kategori.</p>
    </header>

    <div class="toolbar">
      <SearchBar v-model="query" />
      <div class="toolbar-right">
        <label class="sort">
          <span class="visually-hidden">Urutkan</span>
          <select v-model="order">
            <option value="newest">Terbaru</option>
            <option value="oldest">Terlama</option>
            <option value="title">Judul A–Z</option>
          </select>
        </label>
        <ViewToggle v-model="view" />
      </div>
    </div>

    <div class="filters">
      <FilterChips v-model="memberId" :options="memberOptions" label="Pemilik" />
      <FilterChips v-model="category" :options="categoryOptions" label="Kategori" />
    </div>

    <!-- Visibility of system status: jumlah hasil selalu terlihat -->
    <p class="status" role="status" aria-live="polite">
      <template v-if="loading">Memuat arsip dari server…</template>
      <template v-else-if="loaded">
        Menampilkan {{ results.length }} dari {{ projects.length }} proyek
        <AppButton v-if="isFiltered" variant="ghost" size="sm" @click="resetFilters">
          Hapus filter
        </AppButton>
      </template>
    </p>

    <div v-if="loading" class="grid-auto">
      <ProjectCardSkeleton v-for="n in 6" :key="n" />
    </div>

    <StateError
      v-else-if="error"
      :message="error.message"
      :retrying="loading"
      @retry="fetchProjects({ force: true })"
    />

    <StateEmpty
      v-else-if="loaded && projects.length === 0"
      title="Lemari arsip masih kosong"
      message="Belum ada proyek yang tersimpan di server."
    >
      <template #actions>
        <AppButton to="/admin/proyek">Tambah proyek di panel admin</AppButton>
      </template>
    </StateEmpty>

    <StateEmpty
      v-else-if="results.length === 0"
      title="Tidak ada proyek yang cocok"
      :message="`Tidak ada hasil untuk kombinasi filter ini${query ? ` dan kata kunci “${query}”` : ''}.`"
    >
      <template #actions>
        <AppButton variant="secondary" @click="resetFilters">Hapus semua filter</AppButton>
      </template>
    </StateEmpty>

    <component
      :is="viewComponent"
      v-else
      :projects="results"
      :get-member="getMemberById"
      @open="openProject"
    />
  </section>
</template>

<style scoped>
.intro {
  margin-bottom: var(--space-8);
}
.toolbar {
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto;
  gap: var(--space-4);
  margin-bottom: var(--space-5);
}
.toolbar-right {
  display: flex;
  gap: var(--space-3);
}
.sort select {
  height: 100%;
  padding: 0 var(--space-4);
  border: 1.5px solid var(--c-line);
  border-radius: var(--radius-device);
  background: var(--c-paper);
}
.filters {
  display: grid;
  gap: var(--space-3);
  padding: var(--space-5);
  background: var(--c-paper);
  border-radius: var(--radius-paper);
  box-shadow: var(--shadow-paper);
}
.status {
  display: flex;
  align-items: center;
  gap: var(--space-3);
  min-height: 2.5rem;
  margin: var(--space-6) 0;
  color: var(--c-ink-soft);
  font-size: var(--fs-sm);
}
@media (max-width: 600px) {
  .toolbar {
    grid-template-columns: 1fr;
  }
}
</style>
