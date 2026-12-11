<script setup>
import { ref, computed, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import ProjectCover from '@/components/project/ProjectCover.vue'
import AppButton from '@/components/ui/AppButton.vue'
import AppBadge from '@/components/ui/AppBadge.vue'
import AppCard from '@/components/ui/AppCard.vue'
import AppModal from '@/components/ui/AppModal.vue'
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
const { fetchMembers, getMemberById } = useMembers()
const { projectsOf, fetchProjects } = useProjects()

// GET /projects/:id
const { data: project, loading, error, run } = useRequest(api.getProject)

watch(
  () => route.params.id,
  async (id) => {
    if (!id) return
    fetchMembers()
    fetchProjects()
    const result = await run(id)
    setCurrentLabel(result?.title)
  },
  { immediate: true },
)

const owner = computed(() => (project.value ? getMemberById(project.value.memberId) : null))
const isNotFound = computed(() => error.value?.status === 404)

// Proyek lain milik anggota yang sama untuk navigasi berikutnya/sebelumnya
const siblings = computed(() => (project.value ? projectsOf(project.value.memberId) : []))
const position = computed(() => siblings.value.findIndex((p) => String(p.id) === String(route.params.id)))
const prevProject = computed(() => siblings.value[position.value - 1] || null)
const nextProject = computed(() => siblings.value[position.value + 1] || null)

// Galeri: modal pratinjau (state lokal)
const previewIndex = ref(null)
const previewOpen = computed(() => previewIndex.value !== null)
</script>

<template>
  <div class="container section">
    <div v-if="loading" class="layout" aria-busy="true">
      <div class="skeleton" style="height: 640px"></div>
      <div class="skeleton" style="height: 360px"></div>
    </div>

    <StateEmpty
      v-else-if="isNotFound"
      title="Dokumen tidak ditemukan di arsip"
      message="Proyek ini mungkin sudah dihapus atau tautannya salah."
    >
      <template #actions>
        <AppButton to="/proyek">Kembali ke arsip</AppButton>
      </template>
    </StateEmpty>

    <StateError v-else-if="error" :message="error.message" @retry="run(route.params.id)" />

    <div v-else-if="project" class="layout">
      <!-- Kolom kiri (2fr): dokumen dengan pola baca F -->
      <article class="document">
        <ProjectCover :category="project.category" :accent="owner?.accent" :label="`Sampul ${project.title}`" />
        <div class="doc-body">
          <p class="doc-no mono">Dokumen No. {{ String(project.id).padStart(3, '0') }}</p>
          <h1>{{ project.title }}</h1>
          <p class="lead">{{ project.summary }}</p>
          <AppBadge v-if="project.isDummy" tone="note">Proyek contoh, akan diganti proyek asli</AppBadge>

          <h2>Latar belakang</h2>
          <p>{{ project.background }}</p>

          <h2>Tujuan</h2>
          <ul>
            <li v-for="g in project.goals" :key="g">{{ g }}</li>
          </ul>

          <h2>Fitur utama</h2>
          <ul>
            <li v-for="f in project.features" :key="f">{{ f }}</li>
          </ul>

          <h2>Kontribusi {{ owner?.name }}</h2>
          <p>{{ project.contribution }}</p>

          <h2>Hasil</h2>
          <p>{{ project.outcome }}</p>

          <h2>Yang dipelajari</h2>
          <ul>
            <li v-for="l in project.learnings" :key="l">{{ l }}</li>
          </ul>

          <h2>Dokumentasi visual</h2>
          <div class="gallery">
            <button
              v-for="(item, i) in project.gallery"
              :key="item"
              type="button"
              class="shot"
              @click="previewIndex = i"
            >
              <ProjectCover :category="project.category" :accent="owner?.accent" />
              <span>{{ item }}</span>
            </button>
          </div>
        </div>
      </article>

      <!-- Kolom kanan (1fr): lembar disposisi yang menempel saat di-scroll -->
      <aside class="pane">
        <AppCard as="div">
          <template #header>
            <h2 class="pane-title">Lembar disposisi</h2>
          </template>
          <dl class="facts">
            <div>
              <dt>Pemilik</dt>
              <dd>
                <RouterLink v-if="owner" :to="{ name: 'member', params: { id: owner.id } }">
                  {{ owner.name }}
                </RouterLink>
              </dd>
            </div>
            <div>
              <dt>Kategori</dt>
              <dd>{{ project.category }}</dd>
            </div>
            <div>
              <dt>Tahun</dt>
              <dd>{{ project.year }}</dd>
            </div>
            <div>
              <dt>Konteks</dt>
              <dd>{{ project.context }}</dd>
            </div>
            <div>
              <dt>Teknologi</dt>
              <dd class="tech">
                <AppBadge v-for="t in project.tech" :key="t">{{ t }}</AppBadge>
              </dd>
            </div>
          </dl>
          <template #footer>
            <AppButton v-if="project.demoUrl" :href="project.demoUrl" block>Buka demo</AppButton>
            <AppButton v-if="project.repoUrl" :href="project.repoUrl" variant="secondary" block>
              Lihat repositori
            </AppButton>
            <p v-if="!project.demoUrl && !project.repoUrl" class="muted small">
              Demo dan repositori belum dipublikasikan.
            </p>
          </template>
        </AppCard>
        <AppButton variant="ghost" @click="router.push({ name: 'projects' })">Kembali ke arsip</AppButton>
      </aside>

      <nav class="pager" aria-label="Proyek lain dari pemilik yang sama">
        <RouterLink v-if="prevProject" :to="{ name: 'project-detail', params: { id: prevProject.id } }" class="pager-link">
          <span class="muted small">Sebelumnya</span>
          {{ prevProject.title }}
        </RouterLink>
        <span v-else></span>
        <RouterLink v-if="nextProject" :to="{ name: 'project-detail', params: { id: nextProject.id } }" class="pager-link next">
          <span class="muted small">Berikutnya</span>
          {{ nextProject.title }}
        </RouterLink>
      </nav>
    </div>

    <AppModal
      :open="previewOpen"
      :title="project?.gallery?.[previewIndex] || ''"
      @close="previewIndex = null"
    >
      <ProjectCover v-if="project" :category="project.category" :accent="owner?.accent" />
      <p class="muted small" style="margin-top: 12px">
        Ganti ilustrasi ini dengan tangkapan layar asli proyek.
      </p>
      <template #footer>
        <AppButton variant="secondary" @click="previewIndex = null">Tutup</AppButton>
      </template>
    </AppModal>
  </div>
</template>

<style scoped>
.layout {
  display: grid;
  grid-template-columns: minmax(0, 2fr) minmax(0, 1fr);
  gap: var(--space-10);
  align-items: start;
}
.document {
  background: var(--c-paper);
  box-shadow: var(--shadow-paper);
  border-radius: var(--radius-paper);
  overflow: hidden;
}
.doc-body {
  padding: var(--space-10);
}
.doc-no {
  font-size: var(--fs-sm);
  color: var(--c-ink-soft);
  margin-bottom: var(--space-2);
}
.doc-body h2 {
  font-size: var(--fs-md);
  margin-top: var(--space-10);
  padding-top: var(--space-4);
  border-top: 1px solid var(--c-line);
}
.doc-body ul {
  padding-left: 1.2rem;
  margin: 0;
}
.doc-body li {
  margin-bottom: var(--space-2);
}
.gallery {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(160px, 1fr));
  gap: var(--space-4);
}
.shot {
  display: grid;
  gap: var(--space-2);
  padding: 0;
  border: none;
  background: transparent;
  cursor: zoom-in;
  text-align: left;
  font-size: var(--fs-sm);
}
.shot:hover :deep(.cover) {
  outline: 3px solid var(--c-note);
}
.pane {
  position: sticky;
  top: calc(var(--nav-h) + var(--space-6));
  display: grid;
  gap: var(--space-4);
}
.pane-title {
  font-size: var(--fs-md);
  margin: 0;
}
.facts {
  display: grid;
  gap: var(--space-4);
  margin: 0;
}
.facts dt {
  font-size: var(--fs-sm);
  color: var(--c-ink-soft);
}
.facts dd {
  margin: 0;
  font-weight: 600;
}
.tech {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
}
.small {
  font-size: var(--fs-sm);
  margin: 0;
}
.pager {
  grid-column: 1 / -1;
  display: flex;
  justify-content: space-between;
  gap: var(--space-6);
}
.pager-link {
  display: grid;
  max-width: 45%;
  padding: var(--space-4) var(--space-5);
  background: var(--c-paper);
  box-shadow: var(--shadow-paper);
  text-decoration: none;
  font-weight: 600;
}
.pager-link.next {
  text-align: right;
}
.pager-link:hover {
  box-shadow: var(--shadow-lift);
}
@media (max-width: 900px) {
  .layout {
    grid-template-columns: 1fr;
  }
  .pane {
    position: static;
  }
  .doc-body {
    padding: var(--space-6);
  }
}
</style>
