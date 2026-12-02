import { describe, it, expect } from 'vitest'
import { useRequest } from '@/composables/useRequest'

describe('useRequest', () => {
  it('UT-18 loading true selama menunggu lalu false, data terisi', async () => {
    let resolve
    const { data, loading, error, run } = useRequest(() => new Promise((r) => (resolve = r)))
    const pending = run()
    expect(loading.value).toBe(true)
    resolve({ id: '1' })
    await pending
    expect(loading.value).toBe(false)
    expect(data.value).toEqual({ id: '1' })
    expect(error.value).toBeNull()
  })
  it('UT-19 error disimpan dan loading kembali false saat gagal', async () => {
    const { data, loading, error, run } = useRequest(() => Promise.reject(new Error('gagal')))
    await run()
    expect(loading.value).toBe(false)
    expect(error.value.message).toBe('gagal')
    expect(data.value).toBeNull()
  })
})
