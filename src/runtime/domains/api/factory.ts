import type { ApiStreamOptions, MovkApiPublicConfig } from '../../types/api'
import type { EndpointPrivateConfig } from '../../types/api/module'
import { resolveEndpointConfig, resolveEndpointName } from './endpoint-config'
import { createApiClient } from './client'
import { openEventStream } from './stream'
import type { ApiClient } from '../../types/api/client'
import type { ApiRuntime } from './runtime'

export function createApi(
  runtime: ApiRuntime,
  publicConfig: MovkApiPublicConfig,
  privateEndpoints?: Record<string, EndpointPrivateConfig>
): ApiClient {
  const endpointCache = new Map<string, ApiClient>()

  const getOrCreateEndpoint = (endpoint?: string): ApiClient => {
    const endpointName = resolveEndpointName(publicConfig, endpoint)
    const cached = endpointCache.get(endpointName)
    if (cached) return cached

    const config = resolveEndpointConfig(publicConfig, endpointName, privateEndpoints)
    const client = createApiClient({ endpoint: endpointName, config, publicConfig, runtime })

    const apiInstance = Object.assign(client, {
      use: (endpoint: string) => getOrCreateEndpoint(endpoint),
      stream: <T>(url: string, options?: ApiStreamOptions<T>) => openEventStream<T>(client, url, options)
    })

    endpointCache.set(endpointName, apiInstance)
    return apiInstance
  }

  return getOrCreateEndpoint()
}
