<script setup>
import DeskStation from './DeskStation.vue'

/**
 * Denah kantor tampak atas. Setiap perabot adalah pintu ke halaman lain:
 * meja → profil anggota, lemari arsip → daftar proyek, pintu → resepsionis, rak server → admin.
 */
defineProps({
  members: { type: Array, default: () => [] },
  counts: { type: Object, default: () => ({}) },
  loading: { type: Boolean, default: false },
  activeId: { type: [String, Number], default: null },
})
const emit = defineEmits(['select'])
</script>

<template>
  <div class="floor" aria-label="Denah kantor Kubikel">
    <RouterLink to="/proyek" class="furniture cabinet" aria-label="Lemari arsip: buka semua proyek">
      <span class="drawer"></span><span class="drawer"></span><span class="drawer"></span>
      <span class="tag">Lemari arsip</span>
    </RouterLink>

    <div class="furniture board" aria-hidden="true">
      <span class="board-line w80"></span>
      <span class="board-line w60"></span>
      <span class="board-postit"></span>
      <span class="board-postit p2"></span>
    </div>

    <RouterLink to="/admin" class="furniture server" aria-label="Rak server: panel admin">
      <span class="unit"><i></i><i></i></span>
      <span class="unit"><i></i><i class="off"></i></span>
      <span class="unit"><i></i><i></i></span>
      <span class="tag">Ruang server</span>
    </RouterLink>

    <div class="desks">
      <template v-if="loading">
        <div v-for="n in 2" :key="n" class="desk-skeleton skeleton"></div>
      </template>
      <template v-else>
        <DeskStation
          v-for="member in members"
          :key="member.id"
          :member="member"
          :project-count="counts[String(member.id)] || 0"
          :active="String(activeId) === String(member.id)"
          @select="emit('select', $event)"
        />
      </template>
    </div>

    <div class="furniture plant-pot" aria-hidden="true"></div>

    <RouterLink to="/kontak" class="furniture door" aria-label="Pintu resepsionis: hubungi kami">
      <span class="door-leaf"></span>
      <span class="tag">Resepsionis</span>
    </RouterLink>

    <div class="furniture printer" aria-hidden="true"><span class="paper"></span></div>
  </div>
</template>

<style scoped>
.floor {
  --tile: 36px;
  position: relative;
  display: grid;
  grid-template-columns: 1fr 2fr 1fr;
  grid-template-areas:
    'cabinet board server'
    'desks desks desks'
    'plant door printer';
  gap: var(--space-6) var(--space-8);
  padding: var(--space-8);
  background:
    linear-gradient(var(--c-line) 1px, transparent 1px) 0 0 / var(--tile) var(--tile),
    linear-gradient(90deg, var(--c-line) 1px, transparent 1px) 0 0 / var(--tile) var(--tile),
    var(--c-paper);
  border: 10px solid var(--c-ink);
  border-radius: 6px;
}
.furniture {
  position: relative;
  text-decoration: none;
  color: var(--c-ink);
}
.tag {
  position: absolute;
  left: 50%;
  bottom: -12px;
  transform: translateX(-50%);
  padding: 1px 8px;
  font-size: 0.72rem;
  font-weight: 600;
  white-space: nowrap;
  background: var(--c-paper);
  border: 1px solid var(--c-line);
  border-radius: 3px;
}
a.furniture:hover .tag,
a.furniture:focus-visible .tag {
  background: var(--c-note);
  color: #1f2a44;
  border-color: transparent;
}

/* Lemari arsip */
.cabinet {
  grid-area: cabinet;
  justify-self: start;
  display: grid;
  gap: 4px;
  width: min(120px, 100%);
  padding: 6px;
  background: #8e9aab;
  border-radius: 3px;
  transition: transform 0.2s ease;
}
.drawer {
  height: 18px;
  background: #b9c3cf;
  border-radius: 2px;
  position: relative;
}
.drawer::after {
  content: '';
  position: absolute;
  left: 50%;
  top: 7px;
  width: 22px;
  height: 4px;
  transform: translateX(-50%);
  background: #6b778a;
  border-radius: 2px;
}
.cabinet:hover .drawer:first-child,
.cabinet:focus-visible .drawer:first-child {
  transform: translateY(6px);
  box-shadow: 0 4px 0 #f4f6f8;
}

/* Papan tulis */
.board {
  grid-area: board;
  align-self: start;
  height: 64px;
  background: #f7f9fb;
  border: 5px solid #9aa6b5;
  border-radius: 3px;
  padding: 10px 14px;
}
.board-line {
  display: block;
  height: 3px;
  margin-bottom: 9px;
  background: #4a6fa5;
  border-radius: 2px;
}
.w80 {
  width: 55%;
}
.w60 {
  width: 35%;
  background: #c8443b;
}
.board-postit {
  position: absolute;
  right: 18px;
  top: 8px;
  width: 26px;
  height: 26px;
  background: var(--c-note);
  transform: rotate(5deg);
}
.board-postit.p2 {
  right: 50px;
  background: #9bd1b4;
  transform: rotate(-4deg);
}

/* Rak server */
.server {
  grid-area: server;
  justify-self: end;
  display: grid;
  gap: 4px;
  width: min(96px, 100%);
  padding: 6px;
  background: #1b2233;
  border-radius: 3px;
}
.unit {
  display: flex;
  gap: 5px;
  justify-content: flex-end;
  align-items: center;
  height: 16px;
  padding: 0 6px;
  background: #2b3954;
  border-radius: 2px;
}
.unit i {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: var(--c-led);
  animation: blink 2.4s steps(2, start) infinite;
}
.unit i.off {
  background: var(--c-note);
  animation-delay: 0.8s;
}
@keyframes blink {
  to {
    opacity: 0.35;
  }
}

/* Area meja */
.desks {
  grid-area: desks;
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: clamp(24px, 8vw, 120px);
  padding-block: var(--space-6);
}
.desk-skeleton {
  aspect-ratio: 1.5 / 1;
}

.plant-pot {
  grid-area: plant;
  justify-self: start;
  width: 54px;
  aspect-ratio: 1;
  border-radius: 50%;
  background: radial-gradient(circle at 40% 40%, #7cc47f, #2e7d4f 70%);
  box-shadow: 0 0 0 6px #8a5a3c;
}

/* Pintu resepsionis (di dinding bawah) */
.door {
  grid-area: door;
  justify-self: center;
  align-self: end;
  width: 120px;
  height: 46px;
  margin-bottom: calc(-1 * var(--space-8) - 10px);
  background: var(--c-paper);
  border-left: 6px solid var(--c-ink);
  border-right: 6px solid var(--c-ink);
}
.door-leaf {
  position: absolute;
  left: 0;
  bottom: 10px;
  width: 100%;
  height: 100%;
  border-top: 3px solid var(--c-wood-dark);
  border-left: 3px solid var(--c-wood-dark);
  border-radius: 100% 0 0 0;
  transform-origin: left bottom;
  transition: transform 0.3s ease;
}
.door .tag {
  bottom: auto;
  top: -14px;
}
.door:hover .door-leaf,
.door:focus-visible .door-leaf {
  transform: scaleX(0.6);
}

.printer {
  grid-area: printer;
  justify-self: end;
  width: 78px;
  height: 46px;
  background: #dfe4ea;
  border: 3px solid #9aa6b5;
  border-radius: 6px;
}
.paper {
  position: absolute;
  left: 18px;
  top: -14px;
  width: 36px;
  height: 18px;
  background: #fff;
  border: 1px solid var(--c-line);
}

@media (max-width: 720px) {
  .floor {
    grid-template-columns: 1fr 1fr;
    grid-template-areas:
      'cabinet server'
      'desks desks'
      'plant printer'
      'door door';
    padding: var(--space-6) var(--space-4);
  }
  .board {
    display: none;
  }
  .desks {
    grid-template-columns: 1fr;
    gap: var(--space-10);
  }
}
</style>
