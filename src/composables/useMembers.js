import { ref, computed } from 'vue'
import { api } from '@/services/api'

// State di tingkat modul → satu sumber kebenaran untuk semua komponen (pola singleton Modul 4).
const members = ref([])
const loading = ref(false)
const error = ref(null)
const loaded = ref(false)

export function useMembers() {
  async function fetchMembers({ force = false } = {}) {
    if (loaded.value && !force) return
    loading.value = true
    error.value = null
    try {
      members.value = await api.getMembers()
      loaded.value = true
    } catch (err) {
      error.value = err
    } finally {
      loading.value = false
    }
  }

  const memberMap = computed(() => Object.fromEntries(members.value.map((m) => [String(m.id), m])))

  function getMemberById(id) {
    return memberMap.value[String(id)] || null
  }

  return { members, loading, error, loaded, fetchMembers, getMemberById }
}
