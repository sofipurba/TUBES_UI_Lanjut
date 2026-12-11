<script setup>
import { computed } from 'vue'

/**
 * Satu meja kerja anggota (tampak atas). Komponen ini dipakai ulang untuk setiap anggota;
 * datanya datang lewat props dan klik dikirim ke induk lewat emit (Modul 3).
 */
const props = defineProps({
  member: { type: Object, required: true },
  projectCount: { type: Number, default: 0 },
  active: { type: Boolean, default: false },
})
const emit = defineEmits(['select'])

const initials = computed(() =>
  props.member.name
    .split(' ')
    .map((w) => w[0])
    .join('')
    .slice(0, 2)
    .toUpperCase(),
)
const hasItem = (item) => (props.member.deskItems || []).includes(item)
</script>

<template>
  <button
    type="button"
    :class="['desk-station', { active }]"
    :style="{ '--accent': member.accent || 'var(--c-partition)' }"
    :aria-label="`Masuk ke meja ${member.name}, ${projectCount} proyek`"
    @click="emit('select', member.id)"
  >
    <span class="partition">
      <span class="plate">Meja {{ member.desk }}</span>
    </span>
    <span class="desk">
      <span class="monitor">
        <span class="screen">
          <span class="screen-name">{{ member.name }}</span>
          <span class="screen-meta">{{ projectCount }} proyek</span>
        </span>
      </span>
      <span class="keyboard"></span>
      <span v-if="hasItem('kopi') || hasItem('teh')" class="mug" :class="{ tea: hasItem('teh') }">
        <span class="steam"></span>
      </span>
      <span v-if="hasItem('tanaman')" class="plant"></span>
      <span v-if="hasItem('buku')" class="books"></span>
      <span v-if="hasItem('headphone')" class="headphone"></span>
      <span v-if="hasItem('sticky-note')" class="notes"><i></i><i></i></span>
    </span>
    <span class="chair" aria-hidden="true">
      <span class="avatar">{{ initials }}</span>
    </span>
    <span class="hint">Masuk ke meja {{ member.name }}</span>
  </button>
</template>

<style scoped>
.desk-station {
  position: relative;
  display: grid;
  justify-items: center;
  gap: 10px;
  width: 100%;
  padding: 0 0 var(--space-4);
  border: none;
  background: transparent;
  cursor: pointer;
  text-align: center;
}
.partition {
  width: 100%;
  height: 14px;
  border-radius: 3px;
  background: var(--accent);
  position: relative;
}
.plate {
  position: absolute;
  left: 50%;
  top: -11px;
  transform: translateX(-50%);
  padding: 1px 10px;
  background: var(--c-paper);
  border: 1.5px solid var(--accent);
  border-radius: 3px;
  font-family: var(--font-mono);
  font-size: 0.72rem;
  font-weight: 500;
  white-space: nowrap;
}
.desk {
  position: relative;
  width: 100%;
  aspect-ratio: 2.2 / 1;
  background:
    repeating-linear-gradient(90deg, transparent 0 22px, rgba(0, 0, 0, 0.04) 22px 23px),
    var(--c-wood);
  border-radius: 4px;
  box-shadow:
    inset 0 -6px 0 var(--c-wood-dark),
    0 10px 18px -12px rgba(0, 0, 0, 0.6);
  transition: transform 0.25s ease, box-shadow 0.25s ease;
}
.monitor {
  position: absolute;
  left: 50%;
  top: 10%;
  width: 52%;
  transform: translateX(-50%);
  padding: 5px;
  background: #1b2233;
  border-radius: 6px;
}
.screen {
  display: grid;
  place-items: center;
  aspect-ratio: 16 / 7;
  background: #2b3954;
  border-radius: 3px;
  color: #e9edf3;
  transition: background-color 0.3s ease;
}
.screen-name {
  font-family: var(--font-display);
  font-weight: 800;
  font-size: clamp(0.9rem, 2vw, 1.25rem);
  line-height: 1;
}
.screen-meta {
  font-family: var(--font-mono);
  font-size: 0.7rem;
  color: var(--c-note);
}
.keyboard {
  position: absolute;
  left: 50%;
  bottom: 14%;
  width: 34%;
  height: 12%;
  transform: translateX(-50%);
  background: repeating-linear-gradient(90deg, #dfe4ea 0 8px, #c7ced8 8px 9px);
  border-radius: 3px;
}
.mug {
  position: absolute;
  right: 9%;
  bottom: 18%;
  width: 9%;
  aspect-ratio: 1;
  border-radius: 50%;
  background: radial-gradient(circle, #5a3a22 0 45%, #f4f4f4 46% 100%);
  box-shadow: 0 2px 0 rgba(0, 0, 0, 0.2);
}
.mug.tea {
  background: radial-gradient(circle, #b07b2c 0 45%, #f4f4f4 46% 100%);
}
.steam {
  position: absolute;
  left: 50%;
  bottom: 80%;
  width: 6px;
  height: 14px;
  border-radius: 6px;
  background: rgba(255, 255, 255, 0.7);
  opacity: 0;
  transform: translateX(-50%);
}
.plant {
  position: absolute;
  left: 6%;
  top: 12%;
  width: 13%;
  aspect-ratio: 1;
  border-radius: 50%;
  background: radial-gradient(circle at 35% 35%, #6fbf73, #2e7d4f 70%);
  box-shadow: 0 0 0 3px #8a5a3c;
}
.books {
  position: absolute;
  left: 6%;
  top: 14%;
  width: 15%;
  height: 34%;
  background: linear-gradient(#c8443b 0 30%, #5b7c8d 30% 62%, #f6d55c 62%);
  border-radius: 2px;
  transform: rotate(-6deg);
}
.headphone {
  position: absolute;
  right: 8%;
  top: 12%;
  width: 13%;
  aspect-ratio: 1;
  border: 4px solid #1b2233;
  border-bottom-color: transparent;
  border-radius: 50%;
}
.notes {
  position: absolute;
  left: 8%;
  bottom: 14%;
  display: flex;
  gap: 3px;
}
.notes i {
  width: 16px;
  height: 16px;
  background: var(--c-note);
  transform: rotate(-8deg);
}
.notes i + i {
  background: #f2a6b8;
  transform: rotate(6deg);
}
.chair {
  width: 26%;
  aspect-ratio: 1;
  max-width: 84px;
  display: grid;
  place-items: center;
  border-radius: 50% 50% 40% 40%;
  background: #3a465f;
  box-shadow: inset 0 6px 0 rgba(255, 255, 255, 0.08);
}
.avatar {
  width: 62%;
  aspect-ratio: 1;
  display: grid;
  place-items: center;
  border-radius: 50%;
  background: var(--accent);
  color: #fff;
  font-weight: 700;
  font-size: 0.85rem;
}
.hint {
  font-weight: 600;
  font-size: var(--fs-sm);
  padding: 4px 12px;
  border-radius: var(--radius-pill);
  background: var(--c-paper);
  box-shadow: var(--shadow-paper);
  transition: background-color 0.2s ease;
}

/* Interaksi: monitor menyala, uap kopi muncul, meja sedikit terangkat */
.desk-station:hover .desk,
.desk-station:focus-visible .desk,
.desk-station.active .desk {
  transform: translateY(-4px);
  box-shadow:
    inset 0 -6px 0 var(--c-wood-dark),
    var(--shadow-lift);
}
.desk-station:hover .screen,
.desk-station:focus-visible .screen,
.desk-station.active .screen {
  background: var(--accent);
}
.desk-station:hover .steam,
.desk-station:focus-visible .steam {
  animation: steam 1.4s ease-out infinite;
}
.desk-station:hover .hint,
.desk-station:focus-visible .hint {
  background: var(--c-note);
  color: #1f2a44;
}
@keyframes steam {
  0% {
    opacity: 0;
    transform: translate(-50%, 0) scaleY(0.6);
  }
  40% {
    opacity: 0.8;
  }
  100% {
    opacity: 0;
    transform: translate(-50%, -14px) scaleY(1.2);
  }
}
</style>
