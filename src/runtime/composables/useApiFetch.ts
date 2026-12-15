import type { NitroFetchRequest } from 'nitropack/types'
import type { UseApiFetchOptions, UseApiFetchReturn } from '../types/api'
import { markRaw } from 'vue'
import { createUseFetch, defineUseFetchAddon, useNuxtApp } from '#imports'

type ApiFetch = <T = unknown, DataT = T>(
  url: NitroFetchRequest | (() => NitroFetchRequest),
  options?: UseApiFetchOptions<T, DataT>
) => UseApiFetchReturn<DataT>

const policy = defineUseFetchAddon<Pick<UseApiFetchOptions, 'endpoint' | 'unwrap' | 'businessCheck' | 'toast' | 'contract'>>({
  key: opts => ['movk', opts.endpoint, opts.businessCheck, opts.unwrap, JSON.stringify(opts.toast)],
  setup(opts) {
    const { $api } = useNuxtApp()
    const api = opts.endpoint ? $api.use(opts.endpoint) : $api
    if (opts.contract) opts.contract = markRaw({ ...opts.contract })
    // 单次超时使用 Nuxt 的取消信号，避免再叠加端点默认值。
    if (opts.timeout !== undefined) {
      opts.onRequest.unshift(({ options }) => { options.timeout = undefined })
    }
    opts.$fetch = api
  }
})

/**
 * API Fetch 组合式函数
 *
 * 基于 Nuxt useFetch 的薄封装，自动注入 $api 实例。
 * 所有核心能力（认证、业务检查、数据解包、Toast、错误归一）由 $api 客户端统一处理。
 *
 * @typeParam T - 业务数据类型（默认已由 $api 自动解包；unwrap: false 时为原始响应类型）
 *
 * @example
 * ```ts
 * // 基础用法（自动解包 data 字段）
 * const { data, pending, error } = await useApiFetch<User[]>('/users')
 *
 * // POST 请求
 * const { data } = await useApiFetch('/users', {
 *   method: 'POST',
 *   body: { name: 'test' }
 * })
 *
 * // 自定义 transform（接收已解包的业务数据）
 * const { data } = await useApiFetch<User[]>('/users', {
 *   transform: (users) => users.filter(u => u.active)
 * })
 *
 * // 使用其他端点
 * const { data } = await useApiFetch('/users', { endpoint: 'v2' })
 *
 * // 自定义 Toast
 * const { data } = await useApiFetch('/users', {
 *   toast: { successMessage: '加载成功' }
 * })
 *
 * // 关闭业务状态码校验（仍按 dataKey 解包，适合 code 字段缺失的场景）
 * const { data } = await useApiFetch('/legacy', { businessCheck: false })
 *
 * // 关闭解包，拿原始响应（与 businessCheck 正交）
 * const { data } = await useApiFetch<ApiResponse>('/external', { unwrap: false })
 *
 * // 用户自定义 hooks：与内置拦截器组合（内置先执行），不会覆盖认证/业务校验/解包/Toast
 * const { data } = await useApiFetch('/users', {
 *   onResponse({ response }) {
 *     // response._data 已是解包后的业务数据（除非 unwrap 为 false）
 *     // 仅业务成功时触发；返回值被 ofetch 忽略，副作用专用
 *     console.log('自定义处理:', response._data)
 *   }
 * })
 *
 * // 变形输出请用 transform 或直接消费自动解包后的 data，而非在 onResponse 中 return
 * ```
 */
export const useApiFetch: ApiFetch = createUseFetch<unknown, string, 'get', string, unknown, unknown, never[], undefined, [typeof policy]>({ addons: [policy] })
