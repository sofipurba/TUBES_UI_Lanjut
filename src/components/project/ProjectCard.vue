<script setup>
import ProjectCover from './ProjectCover.vue'
import AppBadge from '@/components/ui/AppBadge.vue'

/** Kartu proyek berbentuk map dokumen. Data lewat props, klik diteruskan ke induk lewat emit. */
defineProps({
  project: { type: Object, required: true },
  member: { type: Object, default: null },
})
const emit = defineEmits(['open'])
</script>

<template>
  <article class="folder" :style="{ '--accent': member?.accent || 'var(--c-partition)' }">
    <span class="folder-tab">{{ project.category }}</span>
    <div class="folder-body">
      <ProjectCover :category="project.category" :accent="member?.accent" />
      <div class="content">
        <h3 class="title">
          <!-- Seluruh kartu bisa diklik lewat tombol yang membentang (stretched link) -->
          <button type="button" class="stretch" @click="emit('open', project.id)">
            {{ project.title }}
          </button>
        </h3>
        <p class="summary">{{ project.summary }}</p>
        <ul class="tech" aria-label="Teknologi">
          <li v-for="t in project.tech.slice(0, 3)" :key="t">{{ t }}</li>
        </ul>
      </div>
      <footer class="meta">
        <span v-if="member" class="owner">
          <span class="dot" aria-hidden="true"></span>{{ member.name }}
        </span>
        <span class="year mono">{{ project.year }}</span>
        <AppBadge v-if="project.isDummy" tone="note">Contoh</AppBadge>
      </footer>
    </div>
  </article>
</template>

<style scoped>
.folder {
  position: relative;
  padding-top: 26px;
  height: 100%;
}
.folder-tab {
  position: absolute;
  top: 0;
  left: 0;
  max-width: 70%;
  padding: 4px 16px 6px;
  background: var(--c-note-soft);
  border-radius: 8px 8px 0 0;
  font-size: 0.8rem;
  font-weight: 600;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.folder-body {
  height: 100%;
  display: flex;
  flex-direction: column;
  background: var(--c-paper);
  border-top: 6px solid var(--c-note-soft);
  border-radius: 0 var(--radius-paper) var(--radius-paper) var(--radius-paper);
  box-shadow: var(--shadow-paper);
  overflow: hidden;
  transition: transform 0.2s ease, box-shadow 0.2s ease;
}
.folder:hover .folder-body,
.folder:focus-within .folder-body {
  transform: translateY(-4px);
  box-shadow: var(--shadow-lift);
}
.content {
  padding: var(--space-5) var(--space-5) 0;
  flex: 1;
}
.title {
  font-size: 1.1rem;
  margin-bottom: var(--space-2);
}
.stretch {
  all: unset;
  cursor: pointer;
}
.stretch::after {
  content: '';
  position: absolute;
  inset: 0;
}
.stretch:focus-visible {
  outline: 3px solid var(--c-note);
  outline-offset: 4px;
}
.summary {
  font-size: 0.95rem;
  color: var(--c-ink-soft);
}
.tech {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  list-style: none;
  padding: 0;
  margin: 0;
}
.tech li {
  font-size: 0.78rem;
  padding: 1px 8px;
  border: 1px solid var(--c-line);
  border-radius: 3px;
}
.meta {
  display: flex;
  align-items: center;
  gap: var(--space-3);
  padding: var(--space-4) var(--space-5);
  margin-top: var(--space-4);
  border-top: 1px dashed var(--c-line);
  font-size: var(--fs-sm);
}
.owner {
  display: flex;
  align-items: center;
  gap: 6px;
  font-weight: 600;
}
.dot {
  width: 10px;
  height: 10px;
  border-radius: 50%;
  background: var(--accent);
}
.year {
  margin-right: auto;
  color: var(--c-ink-soft);
}
</style>
