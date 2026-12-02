import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import AppButton from '@/components/ui/AppButton.vue'

describe('AppButton', () => {
  it('UT-20 memakai kelas sesuai variant', () => {
    const w = mount(AppButton, { props: { variant: 'danger' }, slots: { default: 'Hapus' } })
    expect(w.classes()).toContain('btn-danger')
  })
  it('UT-21 saat loading tombol nonaktif dan tidak memancarkan click', async () => {
    const w = mount(AppButton, { props: { loading: true }, slots: { default: 'Kirim' } })
    expect(w.attributes('disabled')).toBeDefined()
    await w.trigger('click')
    expect(w.emitted('click')).toBeUndefined()
  })
})
