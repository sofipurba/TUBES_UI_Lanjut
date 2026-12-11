<script setup>
import { computed, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import MemberIdCard from '@/components/member/MemberIdCard.vue'
import ProjectGrid from '@/components/project/ProjectGrid.vue'
import ProjectCardSkeleton from '@/components/project/ProjectCardSkeleton.vue'
import AppButton from '@/components/ui/AppButton.vue'
import AppBadge from '@/components/ui/AppBadge.vue'
import StateError from '@/components/ui/StateError.vue'
import StateEmpty from '@/components/ui/StateEmpty.vue'
import { useRequest } from '@/composables/useRequest'
import { useMembers } from '@/composables/useMembers'
import { useProjects } from '@/composables/useProjects'
import { useBreadcrumb } from '@/composables/useBreadcrumb'
import { api } from '@/services/api'

const route = useRoute()
const router = useRouter()
const { setCurrentLabel } = useBreadcrumb()
const { members, fetchMembers, getMemberById } = useMembers()
const { projectsOf, loading: projectsLoading, error: projectsError, fetchProjects } = useProjects()

// GET /members/:id — permintaan tunggal berdasarkan parameter URL
const { data: member, loading, error, run } = useRequest(api.getMember)

watch(
  () => route.params.id,
  async (id) => {
    if (!id) return
    fetchMembers()
    fetchProjects()
    const result = await run(id)
    setCurrentLabel(result ? `Meja ${result.name}` : '')
  },
  { immediate: true },
)

const memberProjects = computed(() => (member.value ? projectsOf(member.value.id) : []))
const otherMembers = computed(() => members.value.filter((m) => String(m.id) !== String(route.params.id)))
const isNotFound = computed(() => error.value?.status === 404)
</script>

<template>
  <div class="container section">
    <div v-if="loading" class="layout" aria-busy="true">
      <div class="skeleton" style="height: 460px"></div>
      <div class="skeleton" style="height: 300px"></div>
    </div>

    <StateEmpty
      v-else-if="isNotFound"
      title="Meja ini kosong"
      message="Anggota yang kamu cari tidak terdaftar. Mungkin tautannya salah."
    >
      <template #actions>
        <AppButton to="/tim">Kembali ke ruang tim</AppButton>
      </template>
    </StateEmpty>

    <StateError v-else-if="error" :message="error.message" @retry="run(route.params.id)" />

    <div v-else-if="member" class="layout">
      <aside class="badge-col">
        <MemberIdCard :member="member" :project-count="memberProjects.length" />
        <ul class="links">
          <li><a :href="`mailto:${member.email}`">{{ member.email }}</a></li>
          <li><a :href="member.github" target="_blank" rel="noopener">GitHub</a></li>
          <li><a :href="member.linkedin" target="_blank" rel="noopener">LinkedIn</a></li>
        </ul>
      </aside>

      <div class="desk-col">
        <header>
          <AppBadge v-if="member.isDummy" tone="note">Data contoh, ganti dengan data asli</AppBadge>
          <h1>Meja {{ member.name }}</h1>
          <p class="lead">{{ member.bio }}</p>
          <blockquote class="quote">“{{ member.quote }}”</blockquote>
        </header>

        <section aria-labelledby="skill-title">
          <h2 id="skill-title">Keahlian</h2>
          <ul class="skills">
            <li v-for="s in member.skills" :key="s">{{ s }}</li>
          </ul>
        </section>

        <section aria-labelledby="drawer-title">
          <div class="drawer-head">
            <h2 id="drawer-title">Isi laci: proyek {{ member.name }}</h2>
            <AppButton variant="ghost" :to="{ name: 'projects', query: { anggota: member.id } }">
              Buka di arsip
            </AppButton>
          </div>
          <div v-if="projectsLoading" class="grid-auto">
            <ProjectCardSkeleton v-for="n in 3" :key="n" />
          </div>
          <StateError
            v-else-if="projectsError"
            :message="projectsError.message"
            @retry="fetchProjects({ force: true })"
          />
          <StateEmpty
            v-else-if="memberProjects.length === 0"
            title="Laci masih kosong"
            message="Belum ada proyek milik anggota ini."
          />
          <ProjectGrid
            v-else
            :projects="memberProjects"
            :get-member="getMemberById"
            @open="(id) => router.push({ name: 'project-detail', params: { id } })"
          />
        </section>

        <nav v-if="otherMembers.length" class="switch" aria-label="Pindah meja">
          <span class="muted">Mampir juga ke</span>
          <AppButton
            v-for="m in otherMembers"
            :key="m.id"
            variant="secondary"
            :to="{ name: 'member', params: { id: m.id } }"
          >
            Meja {{ m.name }}
          </AppButton>
        </nav>
      </div>
    </div>
  </div>
</template>

<style scoped>
.layout {
  display: grid;
  grid-template-columns: 320px minmax(0, 1fr);
  gap: var(--space-12);
  align-items: start;
}
.badge-col {
  position: sticky;
  top: calc(var(--nav-h) + var(--space-6));
}
.links {
  list-style: none;
  padding: 0;
  margin: var(--space-8) 0 0;
  display: grid;
  gap: var(--space-2);
  text-align: center;
}
.desk-col {
  display: grid;
  gap: var(--space-12);
}
.quote {
  margin: 0;
  padding: var(--space-4) var(--space-6);
  border-left: 4px solid var(--c-note);
  background: var(--c-paper);
  font-size: var(--fs-md);
  font-style: italic;
}
.skills {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-2);
  list-style: none;
  padding: 0;
  margin: 0;
}
.skills li {
  padding: 6px 14px;
  background: var(--c-paper);
  border: 1.5px solid var(--c-line);
  border-radius: var(--radius-paper);
  font-weight: 500;
}
.drawer-head {
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  flex-wrap: wrap;
  gap: var(--space-4);
  margin-bottom: var(--space-4);
}
.switch {
  display: flex;
  align-items: center;
  gap: var(--space-4);
  flex-wrap: wrap;
  padding-top: var(--space-8);
  border-top: 1px solid var(--c-line);
}
@media (max-width: 900px) {
  .layout {
    grid-template-columns: 1fr;
  }
  .badge-col {
    position: static;
  }
}
</style>
