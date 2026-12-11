const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

/** Validasi form kontak. Mengembalikan objek berisi pesan galat per kolom (kosong = valid). */
export function validateContact(form) {
  const errors = {}
  const name = (form.name || '').trim()
  const email = (form.email || '').trim()
  const message = (form.message || '').trim()

  if (!name) errors.name = 'Tulis nama kamu agar kami tahu harus menyapa siapa.'
  else if (name.length < 2) errors.name = 'Nama minimal 2 huruf.'

  if (!email) errors.email = 'Email dibutuhkan untuk membalas pesanmu.'
  else if (!EMAIL_PATTERN.test(email)) errors.email = 'Format email belum benar, contoh: nama@domain.com.'

  if (!form.topic) errors.topic = 'Pilih salah satu keperluan.'

  if (!message) errors.message = 'Pesan masih kosong.'
  else if (message.length < 20) errors.message = `Pesan minimal 20 karakter (sekarang ${message.length}).`

  return errors
}

/** Validasi form proyek baru di panel admin. */
export function validateProject(form) {
  const errors = {}
  if (!(form.title || '').trim()) errors.title = 'Judul proyek wajib diisi.'
  if (!form.memberId) errors.memberId = 'Pilih pemilik proyek.'
  if (!(form.category || '').trim()) errors.category = 'Kategori wajib diisi.'
  if (!(form.summary || '').trim()) errors.summary = 'Ringkasan wajib diisi.'
  else if (form.summary.trim().length > 160) errors.summary = 'Ringkasan maksimal 160 karakter.'
  const year = Number(form.year)
  if (!Number.isInteger(year) || year < 2015 || year > 2030) errors.year = 'Tahun harus antara 2015 dan 2030.'
  return errors
}

export const isValid = (errors) => Object.keys(errors).length === 0
