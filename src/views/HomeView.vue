<script setup>
import { onMounted, computed } from 'vue'
import { useRouter } from 'vue-router'
import OfficeFloor from '@/components/office/OfficeFloor.vue'
import ProjectGrid from '@/components/project/ProjectGrid.vue'
import ProjectCardSkeleton from '@/components/project/ProjectCardSkeleton.vue'
import AppButton from '@/components/ui/AppButton.vue'
import AppCard from '@/components/ui/AppCard.vue'
import StateError from '@/components/ui/StateError.vue'
import { useMembers } from '@/composables/useMembers'
import { useProjects } from '@/composables/useProjects'
import { site } from '@/config/site'

const router = useRouter()
const {
  members,
  loading: membersLoading,
  loaded: membersLoaded,
  error: membersError,
  fetchMembers,
  getMemberById,
} = useMembers()
const {
  featuredProjects,
  countByMember,
  loading: projectsLoading,
  error: projectsError,
  fetchProjects,
} = useProjects()

onMounted(() => {
  fetchMembers()
  fetchProjects()
})

const retry = () => {
  fetchMembers({ force: true })
  fetchProjects({ force: true })
}

// Navigasi programatik (Modul 5): klik meja → halaman meja anggota
const openDesk = (id) => router.push({ name: 'member', params: { id } })
const openProject = (id) => router.push({ name: 'project-detail', params: { id } })

const focusNotes = [
  { title: 'Mulai dari masalah', text: 'Setiap proyek diawali wawancara dan pemetaan proses, bukan langsung desain.' },
  { title: 'Data harus bisa dibaca', text: 'Dashboard dan laporan dibuat untuk orang yang mengambil keputusan.' },
  { title: 'Diuji sebelum diserahkan', text: 'Fungsi diuji per skenario, tampilan dievaluasi dengan pengguna.' },
]

const steps = [
  { title: 'Analisis', text: 'Wawancara, observasi, dan pemodelan proses bisnis.' },
  { title: 'Rancang', text: 'Alur pengguna, wireframe, dan struktur data.' },
  { title: 'Bangun', text: 'Komponen antarmuka, integrasi API, dan basis data.' },
  { title: 'Uji', text: 'Uji fungsional, evaluasi heuristik, dan perbaikan.' },
]

const hasError = computed(() => membersError.value || projectsError.value)
</script>

<template>
  <!-- HERO: pola Z → judul kiri atas, petunjuk kanan, lalu denah kantor sebagai fokus utama -->
  <section class="hero container">
    <div class="hero-text">
      <h1>{{ site.tagline }}</h1>
      <p class="lead">{{ site.description }}</p>
      <div class="hero-actions">
        <AppButton to="/proyek">Buka arsip proyek</AppButton>
        <AppButton to="/kontak" variant="secondary">Hubungi kami</AppButton>
      </div>
    </div>
    <aside class="hero-note" aria-label="Petunjuk">
      <AppCard tone="note" as="div">
        <p class="note-text">Mau kenalan dengan siapa dulu? Klik salah satu meja di denah.</p>
      </AppCard>
    </aside>
  </section>

  <section class="container floor-wrap" aria-labelledby="denah-title">
    <h2 id="denah-title" class="visually-hidden">Denah kantor</h2>
    <StateError
      v-if="membersError"
      :message="membersError.message"
      :retrying="membersLoading"
      @retry="retry"
    />
    <OfficeFloor
      v-else
      :members="members"
      :counts="countByMember"
      :loading="membersLoading || !membersLoaded"
      @select="openDesk"
    />
  </section>

  <section class="section container" aria-labelledby="fokus-title">
    <h2 id="fokus-title">Yang kami pegang saat bekerja</h2>
    <div class="board">
      <AppCard v-for="(note, i) in focusNotes" :key="note.title" tone="note" as="article" :class="`note-${i}`">
        <h3>{{ note.title }}</h3>
        <p>{{ note.text }}</p>
      </AppCard>
    </div>
  </section>

  <section class="section container" aria-labelledby="pilihan-title">
    <div class="section-head">
      <h2 id="pilihan-title">Proyek pilihan</h2>
      <AppButton to="/proyek" variant="ghost">Lihat semua proyek</AppButton>
    </div>
    <div v-if="projectsLoading" class="grid-auto">
      <ProjectCardSkeleton v-for="n in 3" :key="n" />
    </div>
    <StateError
      v-else-if="projectsError"
      :message="projectsError.message"
      @retry="fetchProjects({ force: true })"
    />
    <ProjectGrid
      v-else
      :projects="featuredProjects"
      :get-member="getMemberById"
      @open="openProject"
    />
  </section>

  <section class="section container" aria-labelledby="alur-title">
    <h2 id="alur-title">Cara kami mengerjakan proyek</h2>
    <ol class="steps">
      <li v-for="step in steps" :key="step.title">
        <h3>{{ step.title }}</h3>
        <p class="muted">{{ step.text }}</p>
      </li>
    </ol>
  </section>

  <section class="container" v-if="!hasError">
    <div class="cta">
      <div>
        <h2>Punya proyek atau ajakan kolaborasi?</h2>
        <p>Tinggalkan pesan di resepsionis. Kamu akan mendapat nomor surat sebagai bukti pesan terkirim.</p>
      </div>
      <AppButton to="/kontak" variant="secondary">Tulis pesan</AppButton>
    </div>
  </section>
</template>

<style scoped>
.hero {
  display: grid;
  grid-template-columns: minmax(0, 1.6fr) minmax(0, 1fr);
  gap: var(--space-10);
  align-items: end;
  padding-top: var(--space-12);
  padding-bottom: var(--space-8);
}
.hero h1 {
  max-width: 16ch;
}
.hero-actions {
  display: flex;
  gap: var(--space-3);
  flex-wrap: wrap;
  margin-top: var(--space-6);
}
.hero-note {
  justify-self: end;
  max-width: 260px;
  transform: rotate(2deg);
}
.note-text {
  font-family: var(--font-display);
  font-weight: 700;
  font-size: var(--fs-md);
  margin: 0;
}
.floor-wrap {
  padding-bottom: var(--space-8);
}

.board {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 240px), 1fr));
  gap: var(--space-8);
  padding: var(--space-10) var(--space-8);
  background:
    radial-gradient(circle at 20% 30%, rgba(0, 0, 0, 0.06) 1px, transparent 2px) 0 0 / 9px 9px,
    #c9a27a;
  border: 10px solid var(--c-wood-dark);
  border-radius: 4px;
}
.board :deep(.card) {
  position: relative;
}
.board :deep(.card)::before {
  content: '';
  position: absolute;
  top: -8px;
  left: 50%;
  width: 16px;
  height: 16px;
  transform: translateX(-50%);
  border-radius: 50%;
  background: var(--c-alert);
  box-shadow: 0 2px 2px rgba(0, 0, 0, 0.4);
}
.note-0 {
  transform: rotate(-2deg);
}
.note-1 {
  transform: rotate(1.5deg);
  background: #9bd1b4 !important;
}
.note-2 {
  transform: rotate(-1deg);
  background: #f2b8c6 !important;
}
.board h3 {
  color: #1f2a44;
}
.board p {
  color: #1f2a44;
  margin: 0;
}

.section-head {
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  gap: var(--space-4);
  margin-bottom: var(--space-6);
}

.steps {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: var(--space-6);
  list-style: none;
  counter-reset: step;
  padding: 0;
  margin: 0;
}
.steps li {
  counter-increment: step;
  padding-top: var(--space-5);
  border-top: 3px solid var(--c-ink);
}
.steps li::before {
  content: counter(step);
  display: inline-grid;
  place-items: center;
  width: 30px;
  height: 30px;
  margin-bottom: var(--space-3);
  border-radius: 50%;
  background: var(--c-note);
  color: #1f2a44;
  font-weight: 700;
}

.cta {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: var(--space-8);
  flex-wrap: wrap;
  padding: var(--space-10);
  background: var(--c-partition);
  color: #fff;
  border-radius: var(--radius-paper);
}
.cta h2 {
  color: #fff;
}
.cta p {
  margin: 0;
  opacity: 0.9;
}

@media (max-width: 860px) {
  .hero {
    grid-template-columns: 1fr;
    gap: var(--space-6);
  }
  .hero-note {
    justify-self: start;
  }
  .steps {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}
@media (max-width: 520px) {
  .steps {
    grid-template-columns: 1fr;
  }
}
</style>
