<script setup>
import { computed } from 'vue'

/**
 * Sampul proyek yang digambar dari kategorinya, sehingga web tetap rapi
 * walaupun screenshot asli belum tersedia. Ganti dengan <img> saat proyek asli masuk.
 */
const props = defineProps({
  category: { type: String, default: '' },
  accent: { type: String, default: 'var(--c-partition)' },
  label: { type: String, default: '' },
})

const motif = computed(() => {
  const c = props.category.toLowerCase()
  if (c.includes('web')) return 'browser'
  if (c.includes('ui')) return 'wireframe'
  if (c.includes('basis')) return 'table'
  if (c.includes('data') || c.includes('bi')) return 'chart'
  if (c.includes('analisis')) return 'flow'
  return 'browser'
})
</script>

<template>
  <div class="cover" :style="{ '--accent': accent }" role="img" :aria-label="label || `Ilustrasi ${category}`">
    <svg viewBox="0 0 160 90" preserveAspectRatio="xMidYMid meet" aria-hidden="true">
      <g v-if="motif === 'browser'">
        <rect x="24" y="14" width="112" height="64" rx="4" fill="#fff" />
        <rect x="24" y="14" width="112" height="10" rx="4" fill="#1f2a44" />
        <circle cx="31" cy="19" r="2" fill="#c8443b" /><circle cx="38" cy="19" r="2" fill="#f6d55c" />
        <rect x="32" y="32" width="40" height="6" fill="#1f2a44" />
        <rect x="32" y="42" width="60" height="3" fill="#cfd6de" /><rect x="32" y="48" width="52" height="3" fill="#cfd6de" />
        <rect x="98" y="32" width="30" height="36" fill="var(--accent)" opacity="0.8" />
      </g>
      <g v-else-if="motif === 'wireframe'">
        <rect x="58" y="8" width="44" height="76" rx="6" fill="#fff" />
        <rect x="64" y="18" width="32" height="18" fill="#cfd6de" />
        <path d="M64 18l32 18M96 18L64 36" stroke="#9aa6b5" />
        <rect x="64" y="42" width="24" height="4" fill="#1f2a44" />
        <rect x="64" y="50" width="32" height="3" fill="#cfd6de" />
        <rect x="64" y="66" width="32" height="10" rx="5" fill="var(--accent)" />
        <rect x="20" y="30" width="26" height="18" fill="#f6d55c" transform="rotate(-6 33 39)" />
        <rect x="114" y="40" width="26" height="18" fill="#9bd1b4" transform="rotate(5 127 49)" />
      </g>
      <g v-else-if="motif === 'chart'">
        <rect x="22" y="12" width="116" height="66" rx="3" fill="#fff" />
        <rect x="34" y="50" width="12" height="20" fill="var(--accent)" />
        <rect x="52" y="38" width="12" height="32" fill="var(--accent)" />
        <rect x="70" y="44" width="12" height="26" fill="var(--accent)" />
        <rect x="88" y="26" width="12" height="44" fill="#f6d55c" />
        <polyline points="34,36 58,28 76,32 104,18 126,22" fill="none" stroke="#1f2a44" stroke-width="2" />
        <rect x="108" y="44" width="20" height="4" fill="#cfd6de" /><rect x="108" y="52" width="16" height="4" fill="#cfd6de" />
      </g>
      <g v-else-if="motif === 'table'">
        <g v-for="(pos, i) in [[18, 16], [92, 14], [56, 52]]" :key="i">
          <rect :x="pos[0]" :y="pos[1]" width="50" height="30" fill="#fff" />
          <rect :x="pos[0]" :y="pos[1]" width="50" height="8" :fill="i === 2 ? '#f6d55c' : 'var(--accent)'" />
          <rect :x="pos[0] + 5" :y="pos[1] + 13" width="30" height="3" fill="#cfd6de" />
          <rect :x="pos[0] + 5" :y="pos[1] + 20" width="22" height="3" fill="#cfd6de" />
        </g>
        <path d="M68 31h24M81 46v6" stroke="#1f2a44" stroke-width="2" />
      </g>
      <g v-else>
        <rect x="12" y="36" width="30" height="18" rx="3" fill="#fff" />
        <path d="M80 30l14 15-14 15-14-15z" fill="#f6d55c" />
        <rect x="118" y="20" width="30" height="18" rx="3" fill="#fff" />
        <rect x="118" y="54" width="30" height="18" rx="3" fill="var(--accent)" />
        <path d="M42 45h24M94 45h12v-16h12M106 45v18h12" fill="none" stroke="#1f2a44" stroke-width="2" />
      </g>
    </svg>
  </div>
</template>

<style scoped>
.cover {
  aspect-ratio: 16 / 9;
  background:
    radial-gradient(circle at 1px 1px, rgba(255, 255, 255, 0.25) 1px, transparent 0) 0 0 / 12px 12px,
    var(--accent);
  display: grid;
  place-items: center;
  overflow: hidden;
}
svg {
  width: 100%;
  height: 100%;
}
</style>
