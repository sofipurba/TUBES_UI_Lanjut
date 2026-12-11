import { describe, it, expect, vi } from 'vitest'
import { mount, flushPromises } from '@vue/test-utils'
import { ApiError } from '@/services/api'

vi.mock('vue-router', () => ({
  useRoute: () => ({ params: { id: '99' } }),
  useRouter: () => ({ push: () => {} }),
  RouterLink: { render: () => null },
}))
vi.mock('@/services/api', async (importOriginal) => {
  const actual = await importOriginal()
  return {
    ...actual,
    api: {
      ...actual.api,
      getMember: () => Promise.reject(new ApiError('Data yang dicari tidak ditemukan di server.', 404)),
      getMembers: () => Promise.resolve([]),
      getProjects: () => Promise.resolve([]),
    },
  }
})

import MemberView from '@/views/MemberView.vue'

describe('MemberView', () => {
  it('menampilkan "Meja ini kosong" saat anggota tidak ditemukan (/tim/99)', async () => {
    const w = mount(MemberView, { global: { stubs: { RouterLink: { template: '<a><slot /></a>' } } } })
    await flushPromises()
    expect(w.text()).toContain('Meja ini kosong')
  })
})
