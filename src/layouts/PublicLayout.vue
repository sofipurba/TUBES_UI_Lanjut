<script setup>
import AppNavbar from '@/components/app/AppNavbar.vue'
import AppBreadcrumb from '@/components/app/AppBreadcrumb.vue'
import AppFooter from '@/components/app/AppFooter.vue'
</script>

<template>
  <a class="skip-link" href="#konten">Lewati ke konten</a>
  <AppNavbar />
  <AppBreadcrumb />
  <main id="konten">
    <RouterView />
  </main>
  <AppFooter />
</template>

<style scoped>
.skip-link {
  position: absolute;
  left: -999px;
  top: 8px;
  z-index: 100;
  padding: 8px 14px;
  background: var(--c-note);
  color: #1f2a44;
}
.skip-link:focus {
  left: 8px;
}
</style>
