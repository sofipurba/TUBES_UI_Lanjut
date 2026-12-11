import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import ContactForm from '@/components/contact/ContactForm.vue'

describe('ContactForm', () => {
  it('UT-26 tidak mengirim saat tidak valid dan isian benar tetap tersimpan', async () => {
    const w = mount(ContactForm, { global: { stubs: { Teleport: true } } })
    await w.find('#contact-name').setValue('Budi')
    await w.find('form').trigger('submit')
    expect(w.emitted('submit')).toBeUndefined()
    expect(w.findAll('.field-error').length).toBeGreaterThan(0)
    expect(w.find('#contact-name').element.value).toBe('Budi')
  })
  it('UT-27 mengirim data bersih saat valid', async () => {
    const w = mount(ContactForm, { global: { stubs: { Teleport: true } } })
    await w.find('#contact-name').setValue('  Budi  ')
    await w.find('#contact-email').setValue('budi@mail.com')
    await w.find('#contact-topic').setValue('Lainnya')
    await w.find('#contact-message').setValue('Halo, saya ingin berdiskusi tentang proyek.')
    await w.find('form').trigger('submit')
    expect(w.emitted('submit')[0][0]).toMatchObject({ name: 'Budi', email: 'budi@mail.com', topic: 'Lainnya' })
  })
})
