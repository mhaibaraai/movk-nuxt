import type { $Fetch } from 'ofetch'
import type { ApiStreamOptions } from './stream'

export interface ApiClient extends $Fetch {
  use: (endpoint: string) => ApiClient
  stream: <T = unknown>(url: string, options?: ApiStreamOptions<T>) => Promise<AsyncGenerator<T>>
}
