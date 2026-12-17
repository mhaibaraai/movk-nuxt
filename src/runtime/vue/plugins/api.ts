import type { App } from 'vue'
import { useToast } from '@nuxt/ui/composables/useToast'
import type { VueApiConfig, VueApiInstance } from '../../types/api'
import type { ApiRuntime } from '../../domains/api/runtime'
import { createApi } from '../../domains/api/factory'
import { getDefaultApiConfig } from '../../domains/api/defaults'
import { apiKey, useApiContext } from '../api-platform'

// ofetch 允许绝对地址跳过 baseURL。受保护的跨域服务必须单独声明为端点。
const validateTarget: NonNullable<ApiRuntime['validateTarget']> = ({ request, options }, baseURL) => {
  const path = typeof request === 'string' ? request : request.url
  const origin = globalThis.location.origin
  const endpoint = new URL(baseURL || '/', origin)
  const target = new URL(path, new URL(options.baseURL || '/', origin))
  if (target.origin !== endpoint.origin) throw new TypeError('[@movk/nuxt] URL outside authenticated endpoint')
}

export function useApi(): VueApiInstance {
  return useApiContext().api
}

export default {
  install(app: App, options: VueApiConfig = {}) {
    const { auth, onRequest, onResponse, onError, ...config } = options
    const { getToken, onUnauthorized, ...policy } = auth ?? {}
    const { publicConfig } = getDefaultApiConfig({
      ...config, auth: { enabled: !!getToken, ...policy }
    })
    const runtime: ApiRuntime = {
      validateTarget,
      readToken: () => getToken?.(),
      getToast: () => app.runWithContext(useToast),
      onRequest: context => onRequest?.(context),
      onResponse: context => onResponse?.(context),
      onError: (context, error) => onError?.(context, error),
      async onUnauthorized(context) {
        if (!onUnauthorized) return false
        await onUnauthorized(context)
        return true
      }
    }
    const api = createApi(runtime, publicConfig)
    app.provide(apiKey, { runtime, publicConfig, api })
  }
}
