import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import ViewToggle from '@/components/project/ViewToggle.vue'

describe('ViewToggle', () => {
  it('menandai tampilan aktif dan memancarkan pilihan baru tanpa reload', async () => {
    const w = mount(ViewToggle, { props: { modelValue: 'grid' } })
    const buttons = w.findAll('button')
    expect(buttons[0].attributes('aria-pressed')).toBe('true')
    await buttons[1].trigger('click')
    expect(w.emitted('update:modelValue')[0]).toEqual(['list'])
  })
})
