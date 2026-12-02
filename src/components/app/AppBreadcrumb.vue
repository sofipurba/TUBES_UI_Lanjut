<script setup>
import { computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useBreadcrumb } from '@/composables/useBreadcrumb'

const route = useRoute()
const router = useRouter()
const { current } = useBreadcrumb()

// Menyusun jejak lokasi: Lobi > (induk) > halaman saat ini
const crumbs = computed(() => {
  const list = [{ label: 'Lobi', to: '/' }]
  const parentName = route.meta.parent
  if (parentName) {
    const parent = router.resolve({ name: parentName })
    list.push({ label: parent.meta.crumb, to: parent.path })
  }
  const label = current.value.path === route.path ? current.value.label : ''
  list.push({ label: label || route.meta.crumb, to: null })
  return list
})
</script>

<template>
  <nav v-if="route.name !== 'home'" class="breadcrumb container" aria-label="Lokasi kamu">
    <ol>
      <li v-for="(crumb, i) in crumbs" :key="i">
        <RouterLink v-if="crumb.to" :to="crumb.to">{{ crumb.label }}</RouterLink>
        <span v-else aria-current="page">{{ crumb.label }}</span>
      </li>
    </ol>
  </nav>
</template>

<style scoped>
.breadcrumb {
  padding-top: var(--space-5);
  font-size: var(--fs-sm);
}
ol {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-2);
  list-style: none;
  margin: 0;
  padding: 0;
}
li {
  display: flex;
  align-items: center;
  gap: var(--space-2);
  color: var(--c-ink-soft);
}
li + li::before {
  content: '/';
  color: var(--c-line);
}
a {
  text-decoration: none;
}
a:hover {
  text-decoration: underline;
}
[aria-current='page'] {
  color: var(--c-ink);
  font-weight: 600;
}
</style>
