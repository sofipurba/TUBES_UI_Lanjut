import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import SearchBar from '@/components/project/SearchBar.vue'
import FilterChips from '@/components/project/FilterChips.vue'
import ProjectCard from '@/components/project/ProjectCard.vue'

const project = {
  id: '4', memberId: '2', title: 'RuangRapat', summary: 'Pemesanan ruang', category: 'Aplikasi Web',
  tech: ['Vue.js', 'Node.js'], year: 2025, isDummy: true,
}

describe('SearchBar', () => {
  it('UT-22 mengirim update:modelValue saat mengetik', async () => {
    const w = mount(SearchBar, { props: { modelValue: '' } })
    await w.find('input').setValue('vue')
    expect(w.emitted('update:modelValue')[0]).toEqual(['vue'])
  })
})

describe('FilterChips', () => {
  it('UT-23 menandai opsi aktif dan memancarkan pilihan baru', async () => {
    const options = [{ value: 'all', label: 'Semua' }, { value: '1', label: 'Sofi' }]
    const w = mount(FilterChips, { props: { modelValue: 'all', options, label: 'Pemilik' } })
    const buttons = w.findAll('button')
    expect(buttons[0].attributes('aria-pressed')).toBe('true')
    await buttons[1].trigger('click')
    expect(w.emitted('update:modelValue')[0]).toEqual(['1'])
  })
})

describe('ProjectCard', () => {
  it('UT-24 menampilkan data dari props dan memancarkan open berisi id', async () => {
    const w = mount(ProjectCard, { props: { project, member: { name: 'Erliza', accent: '#8A6A9E' } } })
    expect(w.text()).toContain('RuangRapat')
    expect(w.text()).toContain('Erliza')
    await w.find('button').trigger('click')
    expect(w.emitted('open')[0]).toEqual(['4'])
  })
})
