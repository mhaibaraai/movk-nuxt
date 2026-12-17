import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import type { FetchContext } from 'ofetch'
import { createFetch } from 'ofetch'
import { z } from 'zod'
import type { ResolvedEndpointConfig } from '../../../src/runtime/types/api/module'
import type { ApiError, MovkApiPublicConfig } from '../../../src/runtime/types/api'

const toastAdd = vi.fn()
const navigateToMock = vi.fn(async () => {})
const userSessionClear = vi.fn(async () => {})
const callHook = vi.fn(async (..._args: unknown[]) => {})

vi.mock('#imports', async () => ({
  ...await import('../../helpers/nuxt-error'),
  useNuxtApp: () => ({
    runWithContext: (fn: () => unknown) => fn(),
    callHook
  }),
  useToast: () => ({ add: toastAdd }),
  navigateTo: navigateToMock
}))

vi.mock('#build/movk-session', () => ({
  useUserSession: () => ({ clear: userSessionClear, fetch: vi.fn(async () => {}) })
}))

const { createNuxtRuntime } = await import('../../../src/runtime/domains/api/platform')
const { createApiClient } = await import('../../../src/runtime/domains/api/client')

const config: ResolvedEndpointConfig = {
  baseURL: 'http://localhost/api',
  auth: { enabled: true, unauthorized: { redirect: true, loginPath: '/login', clearSession: true } },
  toast: { enabled: true, success: { show: false }, error: { show: true } },
  response: { successCodes: [0, 200], codeKey: 'code', messageKey: 'message', dataKey: 'data' }
}

const publicConfig: MovkApiPublicConfig = {
  defaultEndpoint: 'default',
  debug: false,
  endpoints: { default: { baseURL: 'http://localhost/api' } }
}

const nuxtApp = {
  runWithContext: (fn: () => unknown) => fn(),
  callHook
} as unknown as Parameters<typeof createNuxtRuntime>[0]

const fetchMock = vi.fn<typeof globalThis.fetch>()

function json(status: number, body: unknown): Response {
  return new Response(JSON.stringify(body), { status, headers: { 'content-type': 'application/json' } })
}

function createClient(overrides: Partial<ResolvedEndpointConfig> = {}) {
  return createApiClient({ endpoint: 'default', config: { ...config, ...overrides }, publicConfig, runtime: createNuxtRuntime(nuxtApp) })
}

function hookNames(): unknown[] {
  return callHook.mock.calls.map(([name]) => name)
}

describe('domains/api/client', () => {
  beforeEach(() => {
    vi.stubGlobal('$fetch', createFetch({ fetch: fetchMock }))
    fetchMock.mockReset()
    toastAdd.mockClear()
    navigateToMock.mockClear()
    userSessionClear.mockClear()
    callHook.mockReset()
  })

  afterEach(() => {
    vi.unstubAllGlobals()
  })

  it('保留真实 HTTP 状态、业务码与请求编号', async () => {
    const response = json(200, { code: 40001, message: '缺少参数' })
    response.headers.set('x-request-id', 'trace-1')
    fetchMock.mockResolvedValueOnce(response)
    await expect(createClient()('/users')).rejects.toMatchObject({
      data: { httpStatus: 200, code: 40001, requestId: 'trace-1', response: { message: '缺少参数' } }
    })
    fetchMock.mockResolvedValueOnce(json(422, { code: 'INVALID' }))
    await expect(createClient()('/users')).rejects.toMatchObject({
      data: { httpStatus: 422, code: 422, businessCode: 'INVALID' }
    })
  })

  it('校验最终参数，日志只显示字段名和省略项', async () => {
    const info = vi.spyOn(console, 'info').mockImplementation(() => {})
    const client = createApiClient({ endpoint: 'default', config, publicConfig: { debug: true }, runtime: createNuxtRuntime(nuxtApp) })
    const parse = vi.fn(z.object({ page: z.number() }).parse)
    fetchMock.mockResolvedValueOnce(json(200, { code: 0, data: 'private-value' }))
    try {
      await client('/users', {
        query: { page: 1, name: undefined },
        headers: { authorization: 'private-value' },
        contract: { query: { parse, shape: { page: {}, name: {} } } }
      })
      expect(parse).toHaveBeenCalledOnce()
      const log = JSON.stringify(info.mock.calls)
      expect(log).toContain('durationMs')
      expect(log).toContain('"omitted":["name"]')
      expect(log).not.toContain('private-value')
    }
    finally {
      info.mockRestore()
    }
  })

  it('使用查询契约时拒绝绕过校验的内嵌查询参数', async () => {
    const query = z.strictObject({ page: z.number() })
    await expect(createClient()('/users?extra=yes', { query: { page: 1 }, contract: { query } })).rejects.toThrow('query')
    expect(fetchMock).not.toHaveBeenCalled()
  })

  it('端点重试策略不重复提交写请求', async () => {
    fetchMock.mockImplementation(async () => json(503, {}))
    await expect(createClient({ retry: 1 })('/users', { method: 'POST' })).rejects.toMatchObject({ status: 503 })
    expect(fetchMock).toHaveBeenCalledTimes(1)
  })

  it('契约失败不发送请求', async () => {
    const parse = () => { throw new Error('missing id') }
    await expect(createClient()('/users', { contract: { body: { parse } } })).rejects.toThrow('missing id')
    expect(fetchMock).not.toHaveBeenCalled()
  })

  it('调用方传入取消信号时仍执行端点超时', async () => {
    fetchMock.mockImplementationOnce((_url, init) => new Promise((_resolve, reject) => {
      init?.signal?.addEventListener('abort', () => reject(init.signal?.reason))
    }))
    await expect(createClient({ timeout: 10, retry: false })('/users', {
      signal: new AbortController().signal
    })).rejects.toMatchObject({ data: { kind: 'timeout' } })
  }, 500)

  it('传输请求前应用契约的默认值，保留 false 与 null', async () => {
    fetchMock.mockResolvedValueOnce(json(200, { code: 0 }))
    await createClient()('/users', {
      method: 'POST',
      contract: {
        query: { parse: () => ({ page: 1 }) },
        body: { parse: () => ({ enabled: false, team: null }) }
      }
    })
    expect(fetchMock.mock.calls[0]?.[0]).toContain('?page=1')
    expect(fetchMock.mock.calls[0]?.[1]?.body).toBe('{"enabled":false,"team":null}')
  })

  describe('钩子组合', () => {
    it('用户 onResponse 不覆盖内置解包，且拿到解包后的数据', async () => {
      fetchMock.mockResolvedValue(json(200, { code: 0, data: { id: 1 } }))
      const seen: unknown[] = []

      const data = await createClient()('/users', {
        onResponse: ({ response }) => { seen.push(response?._data) }
      })

      expect(data).toEqual({ id: 1 })
      expect(seen).toEqual([{ id: 1 }])
    })

    it('raw 同样走内置管线', async () => {
      fetchMock.mockResolvedValue(json(200, { code: 0, data: 'x' }))

      const response = await createClient().raw('/users')

      expect(response._data).toBe('x')
    })

    it('用户钩子内抛出的错误原样抛出且不上报', async () => {
      fetchMock.mockResolvedValue(json(200, { code: 0, data: 'x' }))
      const boom = new TypeError('boom')

      await expect(createClient()('/users', { onRequest: () => { throw boom } })).rejects.toBe(boom)
      expect(hookNames()).not.toContain('movk:api:error')
    })
  })

  describe('失败只上报一次', () => {
    it('GET 500 经显式重试后只派发一次 error hook 与一次 toast', async () => {
      fetchMock.mockImplementation(async () => json(500, { message: '服务异常' }))

      const error = await createClient()('/users', { retry: 1 }).catch((e: unknown) => e) as ApiError

      expect(fetchMock).toHaveBeenCalledTimes(2)
      expect(error.data).toMatchObject({ kind: 'http', code: 500 })
      expect(hookNames().filter(name => name === 'movk:api:error')).toHaveLength(1)
      expect(toastAdd).toHaveBeenCalledTimes(1)
      expect(toastAdd).toHaveBeenCalledWith(expect.objectContaining({ title: '服务异常' }))
    })

    it('error hook 收到上下文与归一后的错误', async () => {
      fetchMock.mockResolvedValue(json(400, { message: 'bad' }))

      await createClient()('/users', { method: 'POST' }).catch(() => {})

      const call = callHook.mock.calls.find(([name]) => name === 'movk:api:error')!
      expect((call[1] as FetchContext).request).toBe('http://localhost/api/users')
      expect((call[2] as ApiError).data).toMatchObject({ kind: 'http', code: 400, endpoint: 'default' })
    })

    it('业务失败经出口上报', async () => {
      fetchMock.mockResolvedValue(json(200, { code: 40001, message: '业务异常' }))

      await expect(createClient()('/users')).rejects.toMatchObject({ data: { kind: 'business', code: 40001 } })
      expect(hookNames()).toEqual(['movk:api:request', 'movk:api:error'])
      expect(toastAdd).toHaveBeenCalledWith(expect.objectContaining({ title: '业务异常' }))
    })

    it('网络错误归为 network 并上报', async () => {
      fetchMock.mockRejectedValue(new TypeError('Failed to fetch'))

      await expect(createClient()('/users', { retry: false })).rejects.toMatchObject({ data: { kind: 'network' } })
      expect(hookNames()).toContain('movk:api:error')
      expect(toastAdd).toHaveBeenCalledWith(expect.objectContaining({ title: '网络错误' }))
    })

    it('主动中止归为 aborted 且不上报', async () => {
      fetchMock.mockRejectedValue(new DOMException('aborted', 'AbortError'))

      await expect(createClient()('/users')).rejects.toMatchObject({ data: { kind: 'aborted' } })
      expect(hookNames()).not.toContain('movk:api:error')
      expect(toastAdd).not.toHaveBeenCalled()
    })

    it('请求级 toast=false 时失败不弹提示', async () => {
      fetchMock.mockResolvedValue(json(400, { message: 'bad' }))

      await createClient()('/users', { toast: false }).catch(() => {})

      expect(toastAdd).not.toHaveBeenCalled()
    })
  })

  it('403 保留当前会话，不触发重新登录', async () => {
    fetchMock.mockResolvedValueOnce(json(403, { message: '禁止访问' }))
    await expect(createClient()('/users')).rejects.toMatchObject({ data: { httpStatus: 403 } })
    expect(userSessionClear).not.toHaveBeenCalled()
    expect(navigateToMock).not.toHaveBeenCalled()
    expect(hookNames()).not.toContain('movk:api:unauthorized')
  })

  describe('401 处理', () => {
    it.each([
      ['HTTP 401', () => json(401, { message: '未登录' })],
      ['业务码 401', () => json(200, { code: 401, message: '未登录' })],
      ['字符串业务码 401', () => json(200, { code: '401', message: '未登录' })]
    ])('%s：派发 unauthorized、清理会话、重定向，再派发 error', async (_, respond) => {
      fetchMock.mockResolvedValue(respond())

      await expect(createClient()('/me')).rejects.toMatchObject({ status: 401 })

      expect(hookNames()).toEqual(['movk:api:request', 'movk:api:unauthorized', 'movk:api:error'])
      expect(userSessionClear).toHaveBeenCalled()
      expect(navigateToMock).toHaveBeenCalledWith('/login')
    })

    it('业务侧接管后跳过默认处理、error hook 与错误 toast', async () => {
      fetchMock.mockResolvedValue(json(401, { message: '登录已过期' }))
      callHook.mockImplementation(async (name: unknown, _ctx: unknown, result?: unknown) => {
        if (name === 'movk:api:unauthorized') (result as { handled: boolean }).handled = true
      })

      await expect(createClient()('/me')).rejects.toBeDefined()

      expect(hookNames()).toEqual(['movk:api:request', 'movk:api:unauthorized'])
      expect(userSessionClear).not.toHaveBeenCalled()
      expect(navigateToMock).not.toHaveBeenCalled()
      expect(toastAdd).not.toHaveBeenCalled()
    })
  })

  it('自定义底层 fetch 时请求经该实现发出', async () => {
    const custom = vi.fn<typeof globalThis.fetch>(async () => json(200, { code: 0, data: 'via-custom' }))

    const client = createApiClient({ endpoint: 'default', config, publicConfig, runtime: createNuxtRuntime(nuxtApp) }, custom)

    await expect(client('/upload')).resolves.toBe('via-custom')
    expect(custom).toHaveBeenCalled()
    expect(fetchMock).not.toHaveBeenCalled()
  })
})
