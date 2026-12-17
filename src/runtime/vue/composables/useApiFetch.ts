import type { MaybeRefOrGetter } from 'vue'
import { computed, onScopeDispose, ref, shallowRef, toValue, watch } from 'vue'
import { tryOnMounted } from '@vueuse/core'
import type { VueApiError, VueApiFetchOptions, VueApiFetchReturn } from '../../types/api'
import { forwardAbort } from '../../domains/api/abort'
import { useApi } from '../plugins/api'

function request<T, D>(url: MaybeRefOrGetter<string>, options: VueApiFetchOptions<T, D>, lazy: boolean): VueApiFetchReturn<D> {
  const { endpoint, immediate = true, watch: sources, transform, query, body, ...init } = options
  const api = useApi()
  const client = endpoint ? api.use(endpoint) : api
  const data = shallowRef<D | null>(null)
  const error = shallowRef<VueApiError | null>(null)
  const status = ref<'idle' | 'pending' | 'success' | 'error'>('idle')
  let current: AbortController | undefined
  let started = false

  function clear() {
    current?.abort()
    current = undefined
    status.value = 'idle'
    data.value = null
    error.value = null
  }

  async function execute() {
    started = true
    current?.abort()
    const controller = new AbortController()
    current = controller
    status.value = 'pending'
    error.value = null
    const stopForwarding = forwardAbort(init.signal, controller)
    try {
      const result = await client<T>(toValue(url), { ...init, signal: controller.signal, query: toValue(query), body: toValue(body) })
      if (current !== controller) return
      const value = transform ? await transform(result) : result
      if (current !== controller) return
      data.value = value as D
      status.value = 'success'
    }
    catch (cause) {
      if (current !== controller) return
      error.value = cause instanceof Error ? cause : new Error(String(cause))
      status.value = 'error'
    }
    finally {
      stopForwarding()
      if (current === controller) current = undefined
    }
  }

  if (sources !== false) {
    watch([() => toValue(url), () => toValue(query), () => toValue(body), ...sources ?? []], () => {
      if (started) void execute()
    }, { deep: true })
  }
  onScopeDispose(clear, true)
  if (immediate) {
    if (lazy) tryOnMounted(execute)
    else void execute()
  }
  return { data, error, status, pending: computed(() => status.value === 'pending'), execute, refresh: execute, clear }
}

export function useApiFetch<T = unknown, D = T>(url: MaybeRefOrGetter<string>, options: VueApiFetchOptions<T, D> = {}) {
  return request(url, options, false)
}

export function useLazyApiFetch<T = unknown, D = T>(url: MaybeRefOrGetter<string>, options: VueApiFetchOptions<T, D> = {}) {
  return request(url, options, true)
}

export const useClientApiFetch = useLazyApiFetch
