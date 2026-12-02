import { ref, shallowRef } from 'vue'

/**
 * Composable generik untuk satu permintaan API: data, loading, error, dan fungsi run.
 * Dipakai halaman detail agar setiap halaman tidak menulis ulang try/catch/finally.
 */
export function useRequest(fetcher) {
  const data = shallowRef(null)
  const loading = ref(false)
  const error = ref(null)

  async function run(...args) {
    loading.value = true
    error.value = null
    try {
      data.value = await fetcher(...args)
    } catch (err) {
      data.value = null
      error.value = err
    } finally {
      loading.value = false
    }
    return data.value
  }

  return { data, loading, error, run }
}
