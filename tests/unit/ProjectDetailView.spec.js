import { describe, it, expect, vi } from 'vitest'
import { mount, flushPromises } from '@vue/test-utils'
import { ApiError } from '@/services/api'

vi.mock('vue-router', () => ({
  useRoute: () => ({ params: { id: '999' } }),
  useRouter: () => ({ push: () => {}, currentRoute: { value: { name: 'project-detail' } } }),
  RouterLink: { render: () => null },
}))
vi.mock('@/services/api', async (importOriginal) => {
  const actual = await importOriginal()
  return {
    ...actual,
    api: {
      ...actual.api,
      getProject: () => Promise.reject(new ApiError('Data yang dicari tidak ditemukan di server.', 404)),
      getMembers: () => Promise.resolve([]),
      getProjects: () => Promise.resolve([]),
    },
  }
})

import ProjectDetailView from '@/views/ProjectDetailView.vue'

describe('ProjectDetailView', () => {
  it('menampilkan "Dokumen tidak ditemukan" saat proyek tidak ada (/proyek/999)', async () => {
    const w = mount(ProjectDetailView)
    await flushPromises()
    expect(w.text()).toContain('Dokumen tidak ditemukan')
  })
})
