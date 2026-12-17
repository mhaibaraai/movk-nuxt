import { createApp, effectScope, nextTick, ref } from 'vue'
import { afterEach, beforeEach, expect, it, vi } from 'vitest'
import apiPlugin, { useApi } from '../../src/runtime/vue/plugins/api'
import { useApiFetch, useClientApiFetch } from '../../src/runtime/vue/composables/useApiFetch'

vi.mock('../../src/runtime/domains/api/platform', () => import('../../src/runtime/vue/api-platform'))
vi.mock('@nuxt/ui/composables/useToast', () => ({ useToast: () => ({ add: vi.fn() }) }))

beforeEach(() => {
  vi.stubGlobal('location', { origin: 'http://localhost' })
})

afterEach(() => vi.unstubAllGlobals())

it('每个应用独立持有端点、凭据和 401 处理器', async () => {
  const unauthorized = vi.fn()
  const token = ref('first')
  const app = createApp({}).use(apiPlugin, {
    endpoints: { v2: { baseURL: '/v2' } },
    auth: { getToken: () => token.value, onUnauthorized: unauthorized }
  })
  const api = app.runWithContext(useApi)
  const other = createApp({}).use(apiPlugin).runWithContext(useApi)
  const send = vi.fn<typeof fetch>().mockImplementation(async () => Response.json({ code: 200, data: 42 }))
  vi.stubGlobal('fetch', send)
  expect(await api.use('v2')('/value')).toBe(42)
  expect(send.mock.calls[0]?.[0]).toBe('/v2/value')
  expect(new Headers(send.mock.calls[0]?.[1]?.headers).get('Authorization')).toBe('Bearer first')
  token.value = 'second'
  await api('/value')
  expect(new Headers(send.mock.calls[1]?.[1]?.headers).get('Authorization')).toBe('Bearer second')
  await other('/value')
  expect(new Headers(send.mock.calls[2]?.[1]?.headers).has('Authorization')).toBe(false)
  send.mockResolvedValueOnce(Response.json({ code: 401 }))
  await expect(api('/value')).rejects.toMatchObject({ data: { kind: 'business', code: 401 } })
  expect(unauthorized).toHaveBeenCalledOnce()
})

it('参数变化自动刷新，清空和销毁时取消请求', async () => {
  const app = createApp({}).use(apiPlugin)
  const scope = effectScope()
  const query = ref({ page: 1 })
  const send = vi.fn<typeof fetch>().mockImplementation(async url => Response.json({ code: 200, data: url }))
  vi.stubGlobal('fetch', send)
  const state = app.runWithContext(() => scope.run(() => useApiFetch<string>('/items', {
    query, immediate: false, transform: value => value.toUpperCase()
  }))!)
  expect(state.status.value).toBe('idle')
  query.value.page = 2
  await nextTick()
  expect(send).not.toHaveBeenCalled()
  await state.execute()
  expect(state.data.value).toBe('/API/ITEMS?PAGE=2')
  query.value.page++
  await nextTick()
  await vi.waitFor(() => expect(state.data.value).toBe('/API/ITEMS?PAGE=3'))
  state.clear()
  expect(state.data.value).toBeNull()
  const pending = state.refresh()
  scope.stop()
  await pending
  expect(send.mock.calls.at(-1)?.[1]?.signal?.aborted).toBe(true)
  expect(state.data.value).toBeNull()
})

it('拒绝把当前端点的凭据发送到外部地址', async () => {
  const api = createApp({}).use(apiPlugin, {
    auth: { getToken: () => 'test' }
  }).runWithContext(useApi)
  const send = vi.fn<typeof fetch>().mockImplementation(async () => Response.json({ code: 200 }))
  vi.stubGlobal('fetch', send)
  await expect(api('https://example.invalid/users')).rejects.toThrow(/endpoint/)
  await expect(api('/users', { baseURL: 'https://example.invalid' })).rejects.toThrow(/endpoint/)
  expect(send).not.toHaveBeenCalled()
})

it('传入取消信号与超时时无需依赖 AbortSignal.any', async () => {
  const any = Object.getOwnPropertyDescriptor(AbortSignal, 'any')!
  Object.defineProperty(AbortSignal, 'any', { ...any, value: undefined })
  const send = vi.fn<typeof fetch>().mockImplementation(async () => Response.json({ code: 200, data: 'ok' }))
  vi.stubGlobal('fetch', send)
  try {
    const app = createApp({}).use(apiPlugin)
    const signal = new AbortController().signal
    const state = app.runWithContext(() => useApiFetch('/items', { signal, immediate: false }))
    await state.execute()
    expect(state.data.value).toBe('ok')
  }
  finally {
    Object.defineProperty(AbortSignal, 'any', any)
  }
})

it('端点缓存、配置校验与默认端点回退', () => {
  expect(() => createApp({}).use(apiPlugin, { defaultEndpoint: 'missing' })).toThrow(/missing/)
  const app = createApp({}).use(apiPlugin, { endpoints: { v2: { baseURL: '/v2' } } })
  const api = app.runWithContext(useApi)
  expect(api.use('v2')).toBe(api.use('v2'))
  const warn = vi.spyOn(console, 'warn').mockImplementation(() => {})
  try {
    expect(api.use('missing')).toBe(api)
    expect(warn).toHaveBeenCalledWith(expect.stringContaining('missing'))
  }
  finally {
    warn.mockRestore()
  }
})

it('挂载请求使用端点、契约和错误回调，刷新成功后清除错误', async () => {
  const onError = vi.fn()
  const app = createApp({}).use(apiPlugin, {
    endpoints: { v2: { baseURL: '/v2' } },
    onError
  })
  const send = vi.fn<typeof fetch>()
    .mockResolvedValueOnce(Response.json({ code: 401 }, { status: 401 }))
    .mockResolvedValueOnce(Response.json({ code: 0, data: 'done' }))
  vi.stubGlobal('fetch', send)
  const state = app.runWithContext(() => useClientApiFetch<string>('/value', {
    endpoint: 'v2', watch: false, toast: false,
    contract: { query: { parse: () => ({ page: 2 }) } }
  }))
  await vi.waitFor(() => expect(state.status.value).toBe('error'))
  expect(send.mock.calls[0]?.[0]).toBe('/v2/value?page=2')
  expect(state.error.value?.data?.kind).toBe('http')
  expect(onError).toHaveBeenCalledOnce()
  await state.refresh()
  expect(state.error.value).toBeNull()
  expect(state.data.value).toBe('done')
})

it('慢请求完成时不会覆盖新结果', async () => {
  let release: (value: Response) => void = () => {}
  const slow = new Promise<Response>((resolve) => { release = resolve })
  const send = vi.fn<typeof fetch>()
    .mockReturnValueOnce(slow)
    .mockResolvedValueOnce(Response.json({ code: 0, data: 'new' }))
  vi.stubGlobal('fetch', send)
  const app = createApp({}).use(apiPlugin)
  const state = app.runWithContext(() => useApiFetch('/items', { immediate: false, toast: false, watch: false }))
  const first = state.execute()
  await vi.waitFor(() => expect(send).toHaveBeenCalledOnce())
  await state.refresh()
  release(Response.json({ code: 0, data: 'old' }))
  await first
  expect(state.data.value).toBe('new')
})
