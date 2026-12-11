<script setup>
import { computed } from 'vue'

/** Kartu identitas karyawan (ID badge) untuk profil anggota. */
const props = defineProps({
  member: { type: Object, required: true },
  projectCount: { type: Number, default: null },
})
const initials = computed(() => props.member.name.slice(0, 2).toUpperCase())
</script>

<template>
  <article class="badge-card" :style="{ '--accent': member.accent || 'var(--c-partition)' }">
    <span class="lanyard" aria-hidden="true"></span>
    <span class="clip" aria-hidden="true"></span>
    <header class="head">
      <span class="org">Kubikel</span>
      <span class="mono">Meja {{ member.desk }}</span>
    </header>
    <div class="photo" aria-hidden="true">{{ initials }}</div>
    <h2 class="name">{{ member.name }}</h2>
    <p class="role">{{ member.role }}</p>
    <dl class="facts">
      <div>
        <dt>Fokus</dt>
        <dd>{{ member.focus }}</dd>
      </div>
      <div v-if="projectCount !== null">
        <dt>Proyek</dt>
        <dd>{{ projectCount }}</dd>
      </div>
    </dl>
    <div class="barcode" aria-hidden="true"></div>
  </article>
</template>

<style scoped>
.badge-card {
  position: relative;
  width: min(300px, 100%);
  margin-inline: auto;
  margin-top: 70px;
  padding: var(--space-6);
  padding-top: var(--space-8);
  background: var(--c-paper);
  border-radius: 14px;
  box-shadow: var(--shadow-lift);
  text-align: center;
  transform: rotate(-2deg);
  transition: transform 0.4s cubic-bezier(0.34, 1.56, 0.64, 1);
}
.badge-card:hover {
  transform: rotate(0deg);
}
.lanyard {
  position: absolute;
  left: 50%;
  top: -76px;
  width: 22px;
  height: 64px;
  transform: translateX(-50%);
  background: repeating-linear-gradient(180deg, var(--accent) 0 10px, color-mix(in srgb, var(--accent) 70%, #000) 10px 12px);
}
.clip {
  position: absolute;
  left: 50%;
  top: -16px;
  width: 44px;
  height: 22px;
  transform: translateX(-50%);
  border: 4px solid var(--c-line);
  border-radius: 6px;
  background: var(--c-paper);
}
.head {
  display: flex;
  justify-content: space-between;
  font-size: 0.8rem;
  padding-bottom: var(--space-3);
  margin-bottom: var(--space-5);
  border-bottom: 3px solid var(--accent);
}
.org {
  font-family: var(--font-display);
  font-weight: 800;
}
.photo {
  width: 110px;
  aspect-ratio: 1;
  margin: 0 auto var(--space-4);
  display: grid;
  place-items: center;
  border-radius: 8px;
  background: var(--accent);
  color: var(--c-on-accent);
  font-family: var(--font-display);
  font-weight: 800;
  font-size: 2.4rem;
}
.name {
  font-size: var(--fs-xl);
  margin-bottom: var(--space-1);
}
.role {
  color: var(--c-ink-soft);
  margin-inline: auto;
}
.facts {
  display: grid;
  grid-template-columns: 1fr auto;
  gap: var(--space-4);
  text-align: left;
  margin: var(--space-5) 0;
  font-size: var(--fs-sm);
}
dt {
  color: var(--c-ink-soft);
}
dd {
  margin: 0;
  font-weight: 600;
}
.barcode {
  height: 28px;
  background: repeating-linear-gradient(90deg, var(--c-ink) 0 2px, transparent 2px 4px, var(--c-ink) 4px 7px, transparent 7px 9px);
  opacity: 0.8;
}
</style>
