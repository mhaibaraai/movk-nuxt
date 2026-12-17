import { createNuxtRuntime } from '../domains/api/platform'
import type { EndpointPrivateConfig } from '../types/api/module'
import { createApi } from '../domains/api/factory'
import { defineNuxtPlugin, useNuxtApp, useRuntimeConfig } from '#imports'

export default defineNuxtPlugin(() => {
  const nuxtApp = useNuxtApp()
  const runtimeConfig = useRuntimeConfig()

  const publicConfig = runtimeConfig.public.movkApi
  const privateEndpoints = import.meta.server
    ? (runtimeConfig.movkApi as { endpoints?: Record<string, EndpointPrivateConfig> } | undefined)?.endpoints
    : undefined

  return { provide: { api: createApi(createNuxtRuntime(nuxtApp), publicConfig, privateEndpoints) } }
})
