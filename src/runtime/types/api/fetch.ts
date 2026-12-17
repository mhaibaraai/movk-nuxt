import type { $Fetch, AvailableRouterMethod } from 'nitropack/types'
import type { MaybeRefOrGetter } from 'vue'
import type { UseFetchOptions as NuxtUseFetchOptions, AsyncData } from 'nuxt/app'
import type { ApiError, ApiRequestOptions } from './response'
import type { ApiStreamOptions } from './stream'

/**
 * 端点名声明合并入口
 * @description 构建期由模块按 nuxt.config 的 movk.api.endpoints 自动注入；
 * 用户也可在自有 d.ts 中通过 `declare module '@movk/nuxt'` 追加自定义端点名
 */
export interface MovkApiEndpoints {}

/**
 * 已声明的端点名联合
 * @description 派生自 MovkApiEndpoints 的键集合
 */
type EndpointNames = keyof import('@movk/nuxt').MovkApiEndpoints & string

// Vue 没有 Nuxt 的端点声明模板，名称在安装插件时才确定。
export type MovkApiEndpointName = [EndpointNames] extends [never] ? string : EndpointNames

/**
 * API 实例类型
 * @description $fetch.create() 返回的实例，附加 use() 方法支持多端点切换
 */
export type ApiInstance = $Fetch & {
  /** 切换到指定端点，返回该端点的 $fetch 实例 */
  use: (endpoint: MovkApiEndpointName) => ApiInstance
  /**
   * 发起 SSE 流式请求，返回逐条产出分片的异步迭代器
   * @description 复用当前端点的 baseURL、鉴权头、业务码校验与 hook
   */
  stream: <T = unknown>(url: string, options?: ApiStreamOptions<T>) => Promise<AsyncGenerator<T>>
}

/**
 * useApiFetch 选项类型
 * @template T - 业务数据类型（已解包）
 * @template DataT - transform 转换后的类型（默认等于 T）
 */
export type UseApiFetchOptions<T = unknown, DataT = T>
  = Omit<NuxtUseFetchOptions<T, DataT>, '$fetch' | 'method' | keyof ApiRequestOptions> & ApiRequestOptions & {
    contract?: import('ofetch').FetchOptions['contract']
    /** 请求方法；请求经端点 baseURL 发往外部服务，不按本地 Nitro 路由收窄 */
    method?: MaybeRefOrGetter<AvailableRouterMethod<string> | Uppercase<AvailableRouterMethod<string>>>
    /** 使用的端点名称（默认使用 defaultEndpoint） */
    endpoint?: MovkApiEndpointName
  }

/**
 * useApiFetch 返回值类型
 * @template DataT - 最终数据类型
 */
export type UseApiFetchReturn<DataT> = AsyncData<DataT | null, ApiError | null>
