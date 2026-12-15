import { reactive } from 'vue'
import { z } from 'zod'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import type { FetchHook } from 'ofetch'

const useFetchMock = vi.fn((_url: string, _options: object) => ({}))

const v2Instance = Object.assign(() => {}, { use: () => v2Instance })
const defaultInstance = Object.assign(vi.fn(), {
  use: (endpoint: string) => (endpoint === 'v2' ? v2Instance : defaultInstance)
})

vi.mock('#imports', () => ({
  useNuxtApp: () => ({ $api: defaultInstance }),
  defineUseFetchAddon: (addon: unknown) => addon,
  createUseFetch: ({ addons }: { addons: { setup: (options: object) => void }[] }) =>
    (url: string, input: object = {}) => {
      const options = { onRequest: [], ...input }
      for (const addon of addons) addon.setup(options)
      return useFetchMock(url, options)
    }
}))

const { useApiFetch } = await import('../../src/runtime/composables/useApiFetch')

function lastOptions() {
  return useFetchMock.mock.calls.at(-1)?.[1] as unknown as Record<string, unknown>
}

describe('useApiFetch', () => {
  beforeEach(() => {
    useFetchMock.mockClear()
  })

  it('默认使用 $api 实例，未声明 endpoint 键', () => {
    useApiFetch('/users')

    expect(lastOptions().$fetch).toBe(defaultInstance)
    expect('endpoint' in lastOptions()).toBe(false)
  })

  it('指定 endpoint 时切换到对应端点实例', () => {
    useApiFetch('/users', { endpoint: 'v2' as never })

    expect(lastOptions().$fetch).toBe(v2Instance)
  })

  it('请求级选项与用户钩子原样透传给 $api 客户端', () => {
    const onResponse: FetchHook = () => {}
    useApiFetch('/users', { toast: false, businessCheck: false, unwrap: false, onResponse })

    expect(lastOptions()).toMatchObject({ toast: false, businessCheck: false, unwrap: false, onResponse })
  })

  it('自动缓存键交由 Nuxt 生成，显式键原样传入', () => {
    useApiFetch('/users')
    expect(lastOptions()).not.toHaveProperty('key')
    useApiFetch('/users', { key: 'custom' })
    expect(lastOptions().key).toBe('custom')
  })
})

it('useFetch 深层响应式处理后仍可首次解析 Zod 契约', () => {
  const contract = { query: z.strictObject({ page: z.number().int() }) }
  useApiFetch('/users', { contract })
  const options = reactive(lastOptions())
  const active = options.contract as typeof contract
  expect(active.query.parse({ page: 1 })).toEqual({ page: 1 })
})

it('单次超时由 Nuxt 处理，客户端不叠加端点默认超时', () => {
  useApiFetch('/slow', { timeout: 60000 })
  const options = lastOptions()
  expect(options.timeout).toBe(60000)
  const request = { options: { timeout: 15000 } }
  for (const hook of options.onRequest as Array<(ctx: typeof request) => void>) hook(request)
  expect(request.options.timeout).toBeUndefined()
})
