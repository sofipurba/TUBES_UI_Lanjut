<script setup>
import { onMounted, computed } from 'vue'
import AppCard from '@/components/ui/AppCard.vue'
import AppButton from '@/components/ui/AppButton.vue'
import StateError from '@/components/ui/StateError.vue'
import { useProjects } from '@/composables/useProjects'
import { useMembers } from '@/composables/useMembers'
import { useMessages } from '@/composables/useMessages'

const { projects, countByMember, categories, loading, error, fetchProjects } = useProjects()
const { members, fetchMembers, getMemberById } = useMembers()
const { messages, fetchMessages } = useMessages()

onMounted(() => {
  fetchProjects({ force: true })
  fetchMembers()
  fetchMessages()
})

// Metrik turunan (computed) dari state yang sama dengan halaman publik
const stats = computed(() => [
  { label: 'Total proyek', value: projects.value.length },
  { label: 'Kategori', value: categories.value.length },
  { label: 'Pesan masuk', value: messages.value.length },
  { label: 'Masih data contoh', value: projects.value.filter((p) => p.isDummy).length },
])
const recent = computed(() => [...projects.value].sort((a, b) => b.year - a.year).slice(0, 5))
</script>

<template>
  <header class="head">
    <h1>Ringkasan</h1>
    <AppButton to="/admin/proyek">Kelola proyek</AppButton>
  </header>

  <StateError v-if="error" :message="error.message" @retry="fetchProjects({ force: true })" />

  <template v-else>
    <div class="stats">
      <AppCard v-for="s in stats" :key="s.label" as="div">
        <p class="muted label">{{ s.label }}</p>
        <p class="value">{{ loading ? '…' : s.value }}</p>
      </AppCard>
    </div>

    <section class="block">
      <h2>Proyek per anggota</h2>
      <div class="bars">
        <div v-for="m in members" :key="m.id" class="bar-row">
          <span>{{ m.name }}</span>
          <span class="bar">
            <span
              class="fill"
              :style="{
                width: `${((countByMember[String(m.id)] || 0) / Math.max(projects.length, 1)) * 100}%`,
                background: m.accent,
              }"
            ></span>
          </span>
          <span class="mono">{{ countByMember[String(m.id)] || 0 }}</span>
        </div>
      </div>
    </section>

    <section class="block">
      <h2>Proyek terbaru</h2>
      <div class="table-wrap">
        <table>
          <thead>
            <tr><th>Judul</th><th>Pemilik</th><th>Kategori</th><th>Tahun</th></tr>
          </thead>
          <tbody>
            <tr v-if="!loading && recent.length === 0">
              <td colspan="4" class="muted">Belum ada proyek.</td>
            </tr>
            <tr v-for="p in recent" :key="p.id">
              <td>
                <RouterLink :to="{ name: 'project-detail', params: { id: p.id } }">{{ p.title }}</RouterLink>
              </td>
              <td>{{ getMemberById(p.memberId)?.name || '-' }}</td>
              <td>{{ p.category }}</td>
              <td class="mono">{{ p.year }}</td>
            </tr>
          </tbody>
        </table>
      </div>
    </section>
  </template>
</template>

<style scoped>
.head {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: var(--space-4);
  margin-bottom: var(--space-8);
}
.head h1 {
  font-size: var(--fs-2xl);
  margin: 0;
}
.stats {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(170px, 1fr));
  gap: var(--space-4);
}
.label {
  font-size: var(--fs-sm);
  margin: 0;
}
.value {
  font-family: var(--font-display);
  font-size: var(--fs-2xl);
  font-weight: 800;
  margin: 0;
}
.block {
  margin-top: var(--space-12);
}
.bars {
  display: grid;
  gap: var(--space-3);
  max-width: 560px;
}
.bar-row {
  display: grid;
  grid-template-columns: 90px 1fr 30px;
  gap: var(--space-3);
  align-items: center;
}
.bar {
  height: 14px;
  background: var(--c-partition-soft);
  border-radius: 7px;
  overflow: hidden;
}
.fill {
  display: block;
  height: 100%;
  border-radius: 7px;
  transition: width 0.5s ease;
}
.table-wrap {
  overflow-x: auto;
}
table {
  width: 100%;
  border-collapse: collapse;
  background: var(--c-paper);
  box-shadow: var(--shadow-paper);
}
th,
td {
  padding: var(--space-3) var(--space-4);
  text-align: left;
  border-bottom: 1px solid var(--c-line);
}
th {
  font-size: var(--fs-sm);
  color: var(--c-ink-soft);
}
</style>
