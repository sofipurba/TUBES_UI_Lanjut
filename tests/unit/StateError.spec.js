import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import StateError from '@/components/ui/StateError.vue'

describe('StateError', () => {
  it('UT-25 tombol Coba lagi memancarkan retry', async () => {
    const w = mount(StateError, { props: { message: 'Server mati' } })
    expect(w.text()).toContain('Server mati')
    await w.find('button').trigger('click')
    expect(w.emitted('retry')).toHaveLength(1)
  })
})
