import { describe, it, expect } from 'vitest'
import { generateRefNo } from '@/utils/format'

describe('generateRefNo', () => {
  it('UT-28 nomor surat berformat KBK/<tahun>/<4 digit>', () => {
    const ref = generateRefNo(new Date('2026-11-17T13:13:00Z'), () => 0.5)
    expect(ref).toMatch(/^KBK\/2026\/\d{4}$/)
  })
})
