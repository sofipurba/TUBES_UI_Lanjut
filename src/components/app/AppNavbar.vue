<script setup>
import { ref, watch, computed } from 'vue'
import { useRoute } from 'vue-router'
import LampSwitch from './LampSwitch.vue'
import { useClock } from '@/composables/useClock'
import { formatClock } from '@/utils/format'
import { site } from '@/config/site'

const route = useRoute()
const menuOpen = ref(false)
const { now } = useClock()
const clock = computed(() => formatClock(now.value))

const menus = [
  { label: 'Lobi', to: '/', exact: true },
  { label: 'Ruang Tim', to: '/tim' },
  { label: 'Arsip Proyek', to: '/proyek' },
  { label: 'Resepsionis', to: '/kontak' },
]

const isActive = (menu) =>
  menu.exact ? route.path === menu.to : route.path === menu.to || route.path.startsWith(`${menu.to}/`)

// Menu mobile tertutup otomatis setelah pindah halaman
watch(
  () => route.fullPath,
  () => (menuOpen.value = false),
)
</script>

<template>
  <header class="navbar">
    <div class="container nav-inner">
      <RouterLink to="/" class="brand" aria-label="Kubikel, kembali ke lobi">
        <span class="brand-mark" aria-hidden="true"><i></i><i></i></span>
        {{ site.name }}
      </RouterLink>

      <nav id="main-menu" :class="['menu', { open: menuOpen }]" aria-label="Menu utama">
        <RouterLink
          v-for="menu in menus"
          :key="menu.to"
          :to="menu.to"
          :class="['menu-link', { active: isActive(menu) }]"
          :aria-current="isActive(menu) ? 'page' : undefined"
        >
          {{ menu.label }}
        </RouterLink>
      </nav>

      <div class="nav-tools">
        <time class="clock mono" :datetime="now.toISOString()" title="Jam kantor">{{ clock }}</time>
        <LampSwitch />
        <button
          class="burger"
          type="button"
          :aria-expanded="menuOpen"
          aria-controls="main-menu"
          @click="menuOpen = !menuOpen"
        >
          <span class="visually-hidden">{{ menuOpen ? 'Tutup menu' : 'Buka menu' }}</span>
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path v-if="!menuOpen" d="M4 7h16M4 12h16M4 17h16" stroke="currentColor" stroke-width="2" stroke-linecap="round" />
            <path v-else d="M6 6l12 12M18 6L6 18" stroke="currentColor" stroke-width="2" stroke-linecap="round" />
          </svg>
        </button>
      </div>
    </div>
  </header>
</template>

<style scoped>
.navbar {
  position: sticky;
  top: 0;
  z-index: 50;
  height: var(--nav-h);
  background: color-mix(in srgb, var(--c-floor) 88%, transparent);
  backdrop-filter: blur(10px);
  border-bottom: 1px solid var(--c-line);
}
.nav-inner {
  height: 100%;
  display: flex;
  align-items: center;
  gap: var(--space-6);
}
.brand {
  display: flex;
  align-items: center;
  gap: var(--space-3);
  font-family: var(--font-display);
  font-weight: 800;
  font-size: 1.3rem;
  text-decoration: none;
  letter-spacing: -0.02em;
}
.brand-mark {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 3px;
  width: 30px;
  padding: 4px;
  border-radius: 4px;
  background: var(--c-ink);
  border-top: 5px solid var(--c-note);
}
.brand-mark i {
  height: 12px;
  background: var(--c-wood);
}
.menu {
  display: flex;
  gap: var(--space-1);
  margin-left: auto;
}
.menu-link {
  padding: 8px 14px;
  border-radius: var(--radius-device);
  text-decoration: none;
  font-weight: 500;
  color: var(--c-ink-soft);
}
.menu-link:hover {
  color: var(--c-ink);
  background: var(--c-partition-soft);
}
.menu-link.active {
  color: var(--c-ink);
  font-weight: 600;
  box-shadow: inset 0 -3px 0 var(--c-note);
}
.nav-tools {
  display: flex;
  align-items: center;
  gap: var(--space-3);
}
.clock {
  font-size: var(--fs-sm);
  padding: 4px 10px;
  border-radius: 6px;
  background: var(--c-clock-bg);
  color: var(--c-note);
  letter-spacing: 0.05em;
}
.burger {
  display: none;
  width: 40px;
  height: 40px;
  place-items: center;
  border: 1.5px solid var(--c-line);
  border-radius: var(--radius-device);
  background: transparent;
  cursor: pointer;
}
.burger svg {
  width: 22px;
}
@media (max-width: 820px) {
  .burger {
    display: grid;
  }
  .nav-tools {
    margin-left: auto;
  }
  .menu {
    position: absolute;
    top: var(--nav-h);
    left: 0;
    right: 0;
    flex-direction: column;
    padding: var(--space-4) var(--space-6) var(--space-6);
    background: var(--c-floor);
    border-bottom: 1px solid var(--c-line);
    box-shadow: var(--shadow-lift);
    display: none;
  }
  .menu.open {
    display: flex;
  }
  .menu-link {
    padding: 12px;
  }
}
</style>
