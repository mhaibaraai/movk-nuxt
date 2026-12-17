import { ofetch } from 'ofetch'
import type { InjectionKey } from 'vue'
import { inject } from 'vue'
import type { ApiRuntime } from '../domains/api/runtime'
import type { MovkApiPublicConfig, VueApiInstance } from '../types/api'

export const apiKey: InjectionKey<{
  api: VueApiInstance
  runtime: ApiRuntime
  publicConfig: MovkApiPublicConfig
}> = Symbol('movk.api')

export function useApiContext() {
  const context = inject(apiKey)
  if (!context) throw new Error('[@movk/nuxt] Enable movk({ api: true }) and install @movk/nuxt/vue-plugin')
  return context
}

export function getFetch() {
  return ofetch
}

class BrowserApiError<T> extends Error {
  readonly fatal = false
  readonly unhandled = false

  constructor(readonly status: number, message: string, readonly data: T) {
    super(message)
  }

  get statusCode() {
    return this.status
  }

  toJSON() {
    return { statusCode: this.statusCode, message: this.message, data: this.data }
  }
}

export function createError<T>(input: { status: number, message: string, data: T }) {
  return new BrowserApiError(input.status, input.message, input.data)
}

export function isPlatformError(error: unknown) {
  return error instanceof BrowserApiError
}
