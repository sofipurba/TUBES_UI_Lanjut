<script setup>
import { site } from '@/config/site'
</script>

<template>
  <footer class="footer">
    <div class="container footer-inner">
      <div>
        <p class="name">{{ site.name }}</p>
        <p class="muted">{{ site.tagline }}</p>
      </div>
      <nav aria-label="Tautan bawah" class="links">
        <RouterLink to="/tim">Ruang Tim</RouterLink>
        <RouterLink to="/proyek">Arsip Proyek</RouterLink>
        <RouterLink to="/kontak">Resepsionis</RouterLink>
        <RouterLink to="/admin">Ruang Server</RouterLink>
      </nav>
      <p class="muted small">
        Tugas Besar Pengembangan UI Lanjut {{ site.year }}. Dibangun dengan Vue 3.
      </p>
    </div>
  </footer>
</template>

<style scoped>
.footer {
  margin-top: var(--space-20);
  padding-block: var(--space-10);
  background: var(--c-footer-bg);
  color: var(--c-footer-ink);
}
.footer .muted {
  color: inherit;
  opacity: 0.7;
}
.footer-inner {
  display: grid;
  gap: var(--space-6);
  grid-template-columns: 1fr auto;
  align-items: start;
}
.name {
  font-family: var(--font-display);
  font-weight: 800;
  font-size: var(--fs-lg);
  margin-bottom: var(--space-1);
}
.links {
  display: flex;
  gap: var(--space-5);
  flex-wrap: wrap;
}
.links a {
  text-decoration: none;
}
.links a:hover {
  text-decoration: underline;
  text-decoration-color: var(--c-note);
}
.small {
  grid-column: 1 / -1;
  font-size: var(--fs-sm);
  margin: 0;
}
@media (max-width: 640px) {
  .footer-inner {
    grid-template-columns: 1fr;
  }
}
</style>
