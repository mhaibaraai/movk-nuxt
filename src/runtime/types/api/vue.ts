import type { FetchContext, FetchOptions } from 'ofetch'
import type { ComputedRef, MaybeRefOrGetter, Ref, WatchSource } from 'vue'
import type { ApiAuthConfig, ApiEndpointPublicConfig } from './config'
import type { MovkApiPublicConfig } from './module'
import type { ApiErrorData } from './response'
import type { ApiClient } from './client'

export interface VueApiError extends Error {
  status?: number
  data?: ApiErrorData
}

type BrowserAuth = Pick<ApiAuthConfig, 'enabled' | 'headerName' | 'tokenType' | 'customTokenType'>

export interface VueApiConfig extends Omit<MovkApiPublicConfig, 'endpoints' | 'auth'> {
  endpoints?: Record<string, Omit<ApiEndpointPublicConfig, 'auth'> & { auth?: BrowserAuth }>
  auth?: BrowserAuth & {
    getToken?: () => string | null | undefined
    onUnauthorized?: (context: FetchContext) => unknown
  }
  onRequest?: (context: FetchContext) => void | Promise<void>
  onResponse?: (context: FetchContext) => void | Promise<void>
  onError?: (context: FetchContext, error: VueApiError) => void | Promise<void>
}

export type VueApiInstance = ApiClient

export interface VueApiFetchOptions<T = unknown, D = T> extends Omit<FetchOptions<'json'>, 'query' | 'body'> {
  endpoint?: string
  query?: MaybeRefOrGetter<FetchOptions['query']>
  body?: MaybeRefOrGetter<FetchOptions['body']>
  immediate?: boolean
  watch?: false | WatchSource[]
  transform?: (data: T) => D | Promise<D>
}

export interface VueApiFetchReturn<D> {
  data: Ref<D | null>
  error: Ref<VueApiError | null>
  status: Ref<'idle' | 'pending' | 'success' | 'error'>
  pending: ComputedRef<boolean>
  execute: () => Promise<void>
  refresh: () => Promise<void>
  clear: () => void
}
