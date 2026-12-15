import type { FetchContext, FetchOptions } from 'ofetch'

function fields(value: unknown, shape?: Record<string, unknown>) {
  const entries = value instanceof FormData || value instanceof URLSearchParams
    ? Array.from(value.keys())
    : Object.entries(value && typeof value === 'object' ? value : {})
        .filter(([, item]) => item !== undefined)
        .map(([key]) => key)
  return { fields: entries, omitted: Object.keys(shape ?? {}).filter(key => !entries.includes(key)) }
}

/** 每次调用独立保存状态，避免重试时再次解析已经序列化的请求体。 */
export function createContractHook(contract: FetchOptions['contract'], debug: boolean) {
  let parsed = false
  return ({ request, options }: FetchContext) => {
    if (parsed) return
    if (contract?.query) {
      if (typeof request !== 'string' || request.split('#', 1)[0]?.includes('?')) {
        throw new TypeError('使用 query 契约时，请通过 query 传参并使用不含查询串的路径')
      }
      options.query = contract.query.parse(options.query ?? {})
    }
    if (contract?.body) options.body = contract.body.parse(options.body)
    parsed = true
    if (debug) {
      console.info('[@movk/nuxt] Request:', {
        method: options.method || 'GET',
        query: fields(options.query, contract?.query?.shape),
        body: fields(options.body, contract?.body?.shape)
      })
    }
  }
}
