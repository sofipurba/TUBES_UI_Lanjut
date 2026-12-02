import { ref, onMounted, onUnmounted } from 'vue'

/** Jam dinding kantor: memperbarui waktu tiap 30 detik dan membersihkan timer saat komponen dilepas. */
export function useClock(intervalMs = 30000) {
  const now = ref(new Date())
  let timer
  onMounted(() => {
    timer = setInterval(() => (now.value = new Date()), intervalMs)
  })
  onUnmounted(() => clearInterval(timer))
  return { now }
}
