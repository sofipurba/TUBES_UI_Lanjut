import { describe, it, expect, vi } from 'vitest'
import { mount, flushPromises } from '@vue/test-utils'

vi.mock('@/services/api', () => ({
  api: {
    getMessages: () => Promise.resolve([]),
    deleteMessage: () => Promise.resolve({}),
  },
}))

import AdminInboxView from '@/views/admin/AdminInboxView.vue'

describe('AdminInboxView', () => {
  it('menampilkan empty state saat kotak masuk kosong', async () => {
    const w = mount(AdminInboxView)
    await flushPromises()
    expect(w.text()).toContain('Kotak masuk kosong')
  })
})
