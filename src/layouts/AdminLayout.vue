<script setup>
import LampSwitch from '@/components/app/LampSwitch.vue'
import { site } from '@/config/site'

const menus = [
  { label: 'Ringkasan', to: '/admin', exact: true },
  { label: 'Kelola proyek', to: '/admin/proyek' },
  { label: 'Kotak masuk', to: '/admin/pesan' },
]
</script>

<template>
  <!-- Modul 2: Rail (navigasi diam) + Pane (konten bergulir sendiri) -->
  <div class="admin">
    <aside class="rail">
      <RouterLink to="/admin" class="rail-brand">
        {{ site.name }}
        <span>Ruang server</span>
      </RouterLink>
      <nav aria-label="Menu admin">
        <RouterLink
          v-for="m in menus"
          :key="m.to"
          :to="m.to"
          class="rail-link"
          :exact-active-class="m.exact ? 'active' : ''"
          :active-class="m.exact ? '' : 'active'"
        >
          {{ m.label }}
        </RouterLink>
      </nav>
      <div class="rail-bottom">
        <LampSwitch />
        <RouterLink to="/" class="rail-link">Kembali ke web</RouterLink>
      </div>
    </aside>
    <main class="pane">
      <RouterView />
    </main>
  </div>
</template>

<style scoped>
.admin {
  display: grid;
  grid-template-columns: 240px minmax(0, 1fr);
  height: 100vh;
  overflow: hidden;
}
.rail {
  display: flex;
  flex-direction: column;
  gap: var(--space-8);
  padding: var(--space-6);
  background: var(--c-rail);
  color: var(--c-rail-ink);
}
.rail-brand {
  display: grid;
  font-family: var(--font-display);
  font-weight: 800;
  font-size: var(--fs-md);
  text-decoration: none;
}
.rail-brand span {
  font-family: var(--font-body);
  font-weight: 500;
  font-size: var(--fs-sm);
  color: var(--c-note);
}
nav {
  display: grid;
  gap: var(--space-1);
}
.rail-link {
  padding: 10px 14px;
  border-radius: var(--radius-device);
  text-decoration: none;
  color: var(--c-rail-muted);
}
.rail-link:hover {
  background: var(--c-rail-hover);
  color: var(--c-on-accent);
}
.rail-link.active {
  background: var(--c-rail-hover);
  color: var(--c-on-accent);
  box-shadow: inset 3px 0 0 var(--c-led);
}
.rail-bottom {
  margin-top: auto;
  display: grid;
  gap: var(--space-3);
}
.rail-bottom :deep(.lamp) {
  color: var(--c-rail-ink);
  border-color: var(--c-rail-line);
}
.pane {
  overflow-y: auto;
  padding: var(--space-10);
}
@media (max-width: 760px) {
  .admin {
    grid-template-columns: 1fr;
    height: auto;
    overflow: visible;
  }
  .rail {
    gap: var(--space-4);
  }
  nav {
    display: flex;
    flex-wrap: wrap;
  }
  .rail-bottom {
    display: flex;
    align-items: center;
  }
  .pane {
    padding: var(--space-6);
  }
}
</style>
