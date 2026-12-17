import type { $Fetch, FetchContext, FetchHook, FetchOptions } from 'ofetch'
import type { ApiClientDeps } from './report'
import { createContractHook } from './contract'
import { createOnRequest } from './interceptors/request'
import { createOnResponse } from './interceptors/response'
import { getErrorContext, isApiError, toApiError } from './errors'
import { getFetch } from './platform'
import { reportFailure } from './report'
import { forwardAbort } from './abort'

type FetchImpl = typeof globalThis.fetch

// ofetch 仅在请求没有 signal 时自行计时。先让 Nuxt 和调用方应用请求级策略。
function applyTimeout({ options }: FetchContext, cleanups: Array<() => void>) {
  if (!options.signal || !options.timeout) return

  if (typeof AbortSignal.any === 'function' && typeof AbortSignal.timeout === 'function') {
    options.signal = AbortSignal.any([options.signal, AbortSignal.timeout(options.timeout)])
    return
  }

  const controller = new AbortController()
  const stopForwarding = forwardAbort(options.signal, controller)
  const timer = setTimeout(() => {
    controller.abort(new DOMException('The operation timed out', 'TimeoutError'))
  }, options.timeout)
  const cleanup = () => {
    stopForwarding()
    clearTimeout(timer)
  }
  if (controller.signal.aborted) cleanup()
  else controller.signal.addEventListener('abort', cleanup, { once: true })
  if (options.responseType !== 'stream') cleanups.push(cleanup)
  options.signal = controller.signal
}

function toArray<T>(value: T | T[] | undefined): T[] {
  if (value === undefined) return []
  return Array.isArray(value) ? value : [value]
}

/**
 * 创建单端点的 movk 客户端
 *
 * @description 包装一个不带默认钩子的 ofetch 实例：
 * - 每次调用把内置钩子排在用户钩子之前组合，用户传同名钩子不会覆盖内置拦截器
 * - 失败在出口归一为 ApiError 并上报一次：ofetch 重试结束后才进入 catch，网络错误与超时同样覆盖
 * - 传入 fetchImpl 时以其作为底层 fetch（如上传用的 XHR 适配器），缺省沿用全局 $fetch 的实现
 */
export function createApiClient(deps: ApiClientDeps, fetchImpl?: FetchImpl): $Fetch {
  const { endpoint, config } = deps
  const defaults = { baseURL: config.baseURL, headers: config.headers }
  const base = getFetch().create(defaults, fetchImpl ? { fetch: fetchImpl } : undefined)

  const onRequest = createOnRequest(deps)
  const onResponse = createOnResponse(deps)

  function withHooks(options: FetchOptions = {}, cleanups: Array<() => void>): FetchOptions {
    const method = options.method?.toUpperCase() ?? 'GET'
    const timeout = options.timeout ?? (options.responseType === 'stream' || fetchImpl ? undefined : config.timeout)
    return {
      ...options,
      timeout,
      retry: options.retry ?? (method === 'GET' || method === 'HEAD' ? config.retry : false),
      onRequest: [
        onRequest,
        ...toArray(options.onRequest),
        createContractHook(options.contract, !!deps.publicConfig.debug),
        (context: FetchContext) => {
          if (config.auth.enabled) deps.runtime.validateTarget?.(context, config.baseURL)
          applyTimeout(context, cleanups)
        }
      ] as FetchHook[],
      onResponse: [onResponse, ...toArray(options.onResponse)] as FetchHook[]
    }
  }

  const settle = async (error: unknown): Promise<unknown> => {
    const apiError = toApiError(error, endpoint, config.response)
    if (!apiError) return error
    await reportFailure(getErrorContext(error), apiError, deps)
    return apiError
  }

  const raw = async (request: Parameters<$Fetch['raw']>[0], options?: FetchOptions) => {
    const cleanups: Array<() => void> = []
    const start = performance.now()
    let httpStatus: number | undefined
    let kind: string | undefined
    try {
      const response = await base.raw(request, withHooks(options, cleanups))
      httpStatus = response.status
      return response
    }
    catch (error) {
      const failure = await settle(error)
      if (isApiError(failure)) {
        httpStatus = failure.data?.httpStatus
        kind = failure.data?.kind
      }
      throw failure
    }
    finally {
      cleanups.forEach(cleanup => cleanup())
      if (deps.publicConfig.debug) {
        console.info('[@movk/nuxt] Response:', { endpoint, httpStatus, kind, durationMs: Math.round(performance.now() - start) })
      }
    }
  }

  const client = async (request: Parameters<$Fetch>[0], options?: FetchOptions) =>
    (await raw(request, options))._data

  return Object.assign(client, { raw, create: base.create, native: base.native }) as unknown as $Fetch
}
