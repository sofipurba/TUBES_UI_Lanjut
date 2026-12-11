import { describe, it, expect } from 'vitest'
import { validateContact, validateProject, isValid } from '@/utils/validation'

const valid = { name: 'Budi', email: 'budi@mail.com', topic: 'Lainnya', message: 'Pesan ini lebih dari dua puluh karakter.' }

describe('validateContact', () => {
  it('UT-08 form lengkap dianggap valid', () => {
    expect(isValid(validateContact(valid))).toBe(true)
  })
  it('UT-09 semua kolom kosong menghasilkan 4 galat', () => {
    expect(Object.keys(validateContact({ name: '', email: '', topic: '', message: '' }))).toHaveLength(4)
  })
  it('UT-10 format email salah ditolak', () => {
    expect(validateContact({ ...valid, email: 'budi@' }).email).toMatch(/Format email/)
  })
  it('UT-11 spasi saja dianggap kosong (trim)', () => {
    expect(validateContact({ ...valid, name: '   ' }).name).toBeDefined()
  })
  it('UT-12 pesan di bawah 20 karakter ditolak dan jumlahnya ditampilkan', () => {
    expect(validateContact({ ...valid, message: 'pendek' }).message).toMatch(/sekarang 6/)
  })
})

describe('validateProject', () => {
  it('UT-13 tahun di luar rentang ditolak', () => {
    const errors = validateProject({ title: 'A', memberId: '1', category: 'Web', summary: 'ok', year: 2040 })
    expect(errors.year).toBeDefined()
  })
})
