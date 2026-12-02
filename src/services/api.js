/**
 * Lapisan layanan REST API (Modul 6).
 * Komponen tampilan tidak perlu tahu alamat server, header, atau cara membaca status HTTP.
 * Semua itu dikumpulkan di sini.
 */
// Alamat API hanya diambil dari .env (lihat .env.example). Tidak ada alamat yang ditulis langsung di kode.
const API_URL = (import.meta.env.VITE_API_URL ?? '').replace(/\/$/, '')
const MESSAGES_URL = (import.meta.env.VITE_MESSAGES_API_URL || API_URL).replace(/\/$/, '')

if (import.meta.env.DEV && !import.meta.env.VITE_API_URL) {
  console.warn('VITE_API_URL belum diisi. Salin .env.example menjadi .env lalu isi alamat API.')
}

export class ApiError extends Error {
  constructor(message, status = 0) {
    super(message)
    this.name = 'ApiError'
    this.status = status
  }
}

/** Mengubah status HTTP menjadi pesan yang bisa dipahami pengunjung. */
export function messageForStatus(status) {
  if (status === 404) return 'Data yang dicari tidak ditemukan di server.'
  if (status === 429) return 'Server sedang menerima terlalu banyak permintaan. Coba lagi sebentar lagi.'
  if (status >= 500) return 'Server sedang bermasalah. Coba lagi beberapa saat lagi.'
  return `Permintaan gagal diproses (kode ${status}).`
}

export async function request(url, { method = 'GET', body, timeout = 10000 } = {}) {
  const controller = new AbortController()
  const timer = setTimeout(() => controller.abort(), timeout)

  try {
    const response = await fetch(url, {
      method,
      headers: body ? { 'Content-Type': 'application/json' } : undefined,
      body: body ? JSON.stringify(body) : undefined,
      signal: controller.signal,
    })

    if (!response.ok) {
      throw new ApiError(messageForStatus(response.status), response.status)
    }
    return await response.json()
  } catch (err) {
    if (err instanceof ApiError) throw err
    if (err.name === 'AbortError') {
      throw new ApiError('Server terlalu lama merespons. Periksa koneksi lalu coba lagi.')
    }
    throw new ApiError('Tidak bisa terhubung ke server. Periksa koneksi internet lalu coba lagi.')
  } finally {
    clearTimeout(timer)
  }
}

export const api = {
  // members
  getMembers: () => request(`${API_URL}/members`),
  getMember: (id) => request(`${API_URL}/members/${id}`),
  // projects
  getProjects: () => request(`${API_URL}/projects`),
  getProject: (id) => request(`${API_URL}/projects/${id}`),
  createProject: (data) => request(`${API_URL}/projects`, { method: 'POST', body: data }),
  deleteProject: (id) => request(`${API_URL}/projects/${id}`, { method: 'DELETE' }),
  // messages (kotak masuk kontak)
  getMessages: () => request(`${MESSAGES_URL}/messages`),
  createMessage: (data) => request(`${MESSAGES_URL}/messages`, { method: 'POST', body: data }),
  deleteMessage: (id) => request(`${MESSAGES_URL}/messages/${id}`, { method: 'DELETE' }),
}
