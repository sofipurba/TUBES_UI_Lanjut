export function generateRefNo(date = new Date(), random = Math.random) {
  const serial = String(Math.floor(random() * 9000) + 1000)
  return `KBK/${date.getFullYear()}/${serial}`
}

export function formatDateTime(iso) {
  if (!iso) return '-'
  return new Intl.DateTimeFormat('id-ID', { dateStyle: 'medium', timeStyle: 'short' }).format(
    new Date(iso),
  )
}

export function formatClock(date) {
  return new Intl.DateTimeFormat('id-ID', { hour: '2-digit', minute: '2-digit' }).format(date)
}

/** Mengubah string "a, b, c" menjadi array yang rapi. */
export function splitList(value) {
  return String(value || '')
    .split(',')
    .map((s) => s.trim())
    .filter(Boolean)
}
