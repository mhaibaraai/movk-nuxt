import type { FetchContext } from 'ofetch'
import type { ToastProps } from '@nuxt/ui'
import type { ApiAuthConfig, ApiError } from '../../types/api'

export interface ApiRuntime {
  validateTarget?: (context: FetchContext, baseURL: string) => void
  readToken: (auth: ApiAuthConfig) => string | null | undefined
  getToast: () => { add: (props: ToastProps) => unknown } | null
  onRequest: (context: FetchContext) => void | Promise<void>
  onResponse: (context: FetchContext) => void | Promise<void>
  onUnauthorized: (context: FetchContext, auth: ApiAuthConfig) => Promise<boolean>
  onError: (context: FetchContext, error: ApiError) => void | Promise<void>
}
