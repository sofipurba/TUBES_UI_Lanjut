import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import MemberIdCard from '@/components/member/MemberIdCard.vue'

describe('MemberIdCard', () => {
  it('menampilkan nama, peran, dan jumlah proyek dari props', () => {
    const w = mount(MemberIdCard, {
      props: { member: { id: '1', name: 'Sofi', role: 'UI Engineer', focus: 'Antarmuka', accent: '#2e9e6a' }, projectCount: 3 },
    })
    expect(w.text()).toContain('Sofi')
    expect(w.text()).toContain('UI Engineer')
    expect(w.text()).toContain('3')
  })
})
