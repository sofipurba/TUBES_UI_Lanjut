import { ref, computed } from 'vue'
import { api } from '@/services/api'

const projects = ref([])
const loading = ref(false)
const error = ref(null)
const loaded = ref(false)

export function useProjects() {
  async function fetchProjects({ force = false } = {}) {
    if (loaded.value && !force) return
    loading.value = true
    error.value = null
    try {
      projects.value = await api.getProjects()
      loaded.value = true
    } catch (err) {
      error.value = err
    } finally {
      loading.value = false
    }
  }

  /** POST: proyek baru diletakkan di urutan teratas setelah server menyimpannya. */
  async function createProject(payload) {
    const created = await api.createProject(payload)
    projects.value.unshift(created)
    return created
  }

  /** DELETE: hanya dihapus dari state setelah server mengonfirmasi. */
  async function deleteProject(id) {
    await api.deleteProject(id)
    const index = projects.value.findIndex((p) => String(p.id) === String(id))
    if (index !== -1) projects.value.splice(index, 1)
  }

  // Derived state (computed) — tidak menduplikasi data
  const featuredProjects = computed(() => projects.value.filter((p) => p.featured))
  const categories = computed(() => [...new Set(projects.value.map((p) => p.category))].sort())
  const countByMember = computed(() =>
    projects.value.reduce((acc, p) => {
      const key = String(p.memberId)
      acc[key] = (acc[key] || 0) + 1
      return acc
    }, {}),
  )

  function projectsOf(memberId) {
    return projects.value.filter((p) => String(p.memberId) === String(memberId))
  }

  return {
    projects,
    loading,
    error,
    loaded,
    fetchProjects,
    createProject,
    deleteProject,
    featuredProjects,
    categories,
    countByMember,
    projectsOf,
  }
}
