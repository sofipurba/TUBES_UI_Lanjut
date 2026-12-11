import { describe, it, expect, vi } from 'vitest'
import { mount, flushPromises } from '@vue/test-utils'

vi.mock('vue-router', () => ({
  useRoute: () => ({ params: {} }),
  useRouter: () => ({ push: () => {} }),
  RouterLink: { render: () => null },
}))
vi.mock('@/services/api', () => ({
  api: {
    getProjects: () => Promise.resolve([{ id: '1', memberId: '1', title: 'A', category: 'Aplikasi Web', featured: true, year: 2025 }]),
    getMembers: () => Promise.resolve([{ id: '1', name: 'Sofi', accent: '#2e9e6a' }]),
    getMessages: () => Promise.resolve([]),
  },
}))

import AdminDashboardView from '@/views/admin/AdminDashboardView.vue'

describe('AdminDashboardView', () => {
  it('menampilkan jumlah proyek dari state terpusat', async () => {
    const w = mount(AdminDashboardView)
    await flushPromises()
    expect(w.text()).toContain('1')
  })
})
