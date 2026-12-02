import { describe, it, expect, vi, afterEach } from 'vitest'
import { request, ApiError } from '@/services/api'

afterEach(() => vi.unstubAllGlobals())

describe('request (service API)', () => {
  it('UT-14 mengembalikan JSON saat respons 200', async () => {
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue({ ok: true, status: 200, json: async () => [{ id: '1' }] }))
    await expect(request('/projects')).resolves.toEqual([{ id: '1' }])
  })
  it('UT-15 mengirim body JSON dan header saat POST', async () => {
    const fetchMock = vi.fn().mockResolvedValue({ ok: true, status: 201, json: async () => ({ id: '9' }) })
    vi.stubGlobal('fetch', fetchMock)
    await request('/messages', { method: 'POST', body: { name: 'A' } })
    const [, options] = fetchMock.mock.calls[0]
    expect(options.method).toBe('POST')
    expect(options.headers['Content-Type']).toBe('application/json')
    expect(options.body).toBe('{"name":"A"}')
  })
  it('UT-16 status 404 menjadi ApiError dengan pesan ramah', async () => {
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue({ ok: false, status: 404 }))
    await expect(request('/projects/999')).rejects.toMatchObject({ name: 'ApiError', status: 404 })
  })
  it('UT-17 jaringan putus menjadi ApiError koneksi', async () => {
    vi.stubGlobal('fetch', vi.fn().mockRejectedValue(new TypeError('Failed to fetch')))
    const err = await request('/projects').catch((e) => e)
    expect(err).toBeInstanceOf(ApiError)
    expect(err.message).toMatch(/Tidak bisa terhubung/)
  })
})
