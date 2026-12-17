import { expect, it } from 'vitest'
import { useNuxtApp } from '#app'
import { ref } from 'vue'
import { useApi } from '../../src/runtime/composables/useApi'
import { useApiFetch } from '../../src/runtime/composables/useApiFetch'

it('useApi 与 Nuxt 注入的客户端共用默认端点', () => {
  const app = useNuxtApp()
  app.runWithContext(() => {
    expect(useApi()).toBe(app.$api)
    expect(useApi().use('default')).toBe(app.$api)
  })
})

it('交给 Nuxt 区分不同 baseURL、表单数据和响应策略', () => {
  const app = useNuxtApp()
  app.runWithContext(() => {
    const request = (options: Parameters<typeof useApiFetch>[1]) =>
      useApiFetch('/key-check', { immediate: false, ...options }).data
    request({ key: 'shared-users' }).value = 'shared'
    expect(request({ key: 'shared-users', toast: false }).value).toBe('shared')
    const plain = request({})
    plain.value = 'plain'
    expect(request({ baseURL: '/other' }).value).not.toBe('plain')
    expect(request({ unwrap: false }).value).not.toBe('plain')
    expect(request({ businessCheck: true }).value).not.toBe('plain')
    expect(request({ toast: false }).value).not.toBe('plain')
    const form = (id: string) => {
      const body = new FormData()
      body.set('id', id)
      return request({ method: 'POST', body })
    }
    form('a').value = 'first'
    expect(form('b').value).not.toBe('first')
    request({ query: { id: ref('a') } }).value = 'a'
    expect(request({ query: { id: ref('b') } }).value).not.toBe('a')
  })
})

it('显式超时使用 Nuxt 的取消信号', async () => {
  const result = await useNuxtApp().runWithContext(() => useApiFetch('/timeout-check', {
    immediate: false,
    timeout: 25,
    toast: false,
    onRequest: async ({ options }) => {
      await new Promise<void>((resolve) => {
        options.signal?.addEventListener('abort', () => resolve(), { once: true })
      })
      throw options.signal?.reason
    }
  }))
  await result.execute()
  expect(result.status.value).toBe('error')
  expect(result.error.value?.message).toMatch(/timeout|timed out/i)
})
