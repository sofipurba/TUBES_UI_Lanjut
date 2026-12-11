import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import DeskStation from '@/components/office/DeskStation.vue'

describe('DeskStation', () => {
  it('klik meja memancarkan select berisi id anggota', async () => {
    const w = mount(DeskStation, {
      props: { member: { id: '1', name: 'Sofi', desk: 'A', deskItems: [], accent: '#2e9e6a' }, projectCount: 3 },
    })
    await w.trigger('click')
    expect(w.emitted('select')[0]).toEqual(['1'])
  })
})
