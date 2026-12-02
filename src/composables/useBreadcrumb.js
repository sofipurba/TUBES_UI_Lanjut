import { ref } from 'vue'
import { useRoute } from 'vue-router'

// Label halaman saat ini untuk breadcrumb (mis. judul proyek yang baru dimuat dari API).
// Disimpan bersama path-nya agar label lama tidak "bocor" ke halaman lain.
const current = ref({ path: '', label: '' })

export function useBreadcrumb() {
  const route = useRoute()
  const setCurrentLabel = (label) => (current.value = { path: route.path, label: label || '' })
  return { current, setCurrentLabel }
}
