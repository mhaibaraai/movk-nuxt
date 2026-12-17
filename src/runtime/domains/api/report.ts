import type { FetchContext } from 'ofetch'
import type { ApiError, MovkApiPublicConfig } from '../../types/api'
import type { ResolvedEndpointConfig } from '../../types/api/module'
import type { ApiRuntime } from './runtime'
import { showToast } from './toast'

/** 单端点请求管线的共享依赖 */
export interface ApiClientDeps {
  endpoint: string
  config: ResolvedEndpointConfig
  publicConfig: MovkApiPublicConfig
  runtime: ApiRuntime
}

const UNAUTHORIZED_CODE = 401

/** HTTP 状态码或业务码（兼容字符串）为 401 */
export function isUnauthorized(error: ApiError): boolean {
  const code = error.data?.code
  return code !== undefined && code !== null && Number(code) === UNAUTHORIZED_CODE
}

/**
 * 成功上报：派发 `movk:api:response` 并触发成功 toast
 * @description message 为字符串时作固定文案，为响应体时按 messageKey 抽取
 */
export async function reportSuccess(context: FetchContext, message: unknown, deps: ApiClientDeps): Promise<void> {
  const { config, runtime } = deps
  await runtime.onResponse(context)
  showToast('success', message, context.options.toast, config.toast, config.response, context.options.method, runtime)
}

/**
 * 失败上报：401 → `movk:api:unauthorized`（接管后不再派发 error 与错误 toast）→ `movk:api:error` → 错误 toast
 * @description 由客户端出口在 ofetch 重试结束后统一调用，每次请求只上报一次；中止不上报
 */
export async function reportFailure(context: FetchContext | undefined, error: ApiError, deps: ApiClientDeps): Promise<void> {
  if (error.data?.kind === 'aborted') return

  const { config, runtime } = deps
  const fetchContext = context ?? { request: '', options: {} } as FetchContext

  const handled = isUnauthorized(error) && await runtime.onUnauthorized(fetchContext, config.auth)
  if (handled) return

  await runtime.onError(fetchContext, error)
  showToast('error', error.message, fetchContext.options.toast, config.toast, config.response, fetchContext.options.method, runtime)
}
