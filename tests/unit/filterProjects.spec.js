import { describe, it, expect } from 'vitest'
import { filterProjects, sortProjects } from '@/utils/filterProjects'

const projects = [
  { id: '1', memberId: '1', title: 'Sistem Inventaris', summary: 'aset kantor', category: 'Aplikasi Web', tech: ['Vue.js'], year: 2025 },
  { id: '2', memberId: '1', title: 'Redesign Presensi', summary: 'ux', category: 'UI/UX', tech: ['Figma'], year: 2023 },
  { id: '3', memberId: '2', title: 'Dashboard Penjualan', summary: 'umkm', category: 'Data & BI', tech: ['Power BI'], year: 2024 },
]

describe('filterProjects', () => {
  it('UT-01 mengembalikan semua proyek bila tanpa filter', () => {
    expect(filterProjects(projects)).toHaveLength(3)
  })
  it('UT-02 pencarian tidak peka huruf besar/kecil', () => {
    expect(filterProjects(projects, { query: 'DASHBOARD' }).map((p) => p.id)).toEqual(['3'])
  })
  it('UT-03 pencarian juga mencocokkan teknologi', () => {
    expect(filterProjects(projects, { query: 'figma' }).map((p) => p.id)).toEqual(['2'])
  })
  it('UT-04 filter anggota menerima id angka maupun string', () => {
    expect(filterProjects(projects, { memberId: 1 })).toHaveLength(2)
    expect(filterProjects(projects, { memberId: '2' })).toHaveLength(1)
  })
  it('UT-05 kombinasi kategori + anggota', () => {
    expect(filterProjects(projects, { memberId: '1', category: 'UI/UX' }).map((p) => p.id)).toEqual(['2'])
  })
  it('UT-06 hasil kosong bila tidak ada yang cocok', () => {
    expect(filterProjects(projects, { query: 'zzz' })).toEqual([])
  })
  it('UT-07 sortProjects mengurutkan terbaru dan tidak mengubah array asli', () => {
    const sorted = sortProjects(projects, 'newest')
    expect(sorted.map((p) => p.year)).toEqual([2025, 2024, 2023])
    expect(projects[0].year).toBe(2025)
    expect(projects[1].year).toBe(2023)
  })
})
