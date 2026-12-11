import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import ProjectForm from '@/components/admin/ProjectForm.vue'

describe('ProjectForm', () => {
  it('form kosong menampilkan galat dan tidak memancarkan submit', async () => {
    const w = mount(ProjectForm, { props: { members: [{ id: '1', name: 'Sofi' }] } })
    await w.find('form').trigger('submit')
    expect(w.emitted('submit')).toBeUndefined()
    expect(w.findAll('.field-error').length).toBeGreaterThan(0)
  })
})
