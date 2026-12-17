import type { ApiAuthConfig } from '../../types/api'
import type { ApiRuntime } from './runtime'

function buildAuthHeaderValue(token: string, config: ApiAuthConfig): string {
  const tokenType = config.tokenType === 'Custom'
    ? (config.customTokenType || '')
    : (config.tokenType || 'Bearer')

  return tokenType ? `${tokenType} ${token}` : token
}

export function getAuthHeaders(auth: ApiAuthConfig, runtime: ApiRuntime): Record<string, string> {
  const headers: Record<string, string> = {}

  if (!auth.enabled) return headers

  const token = runtime.readToken(auth)

  if (token) {
    const headerName = auth.headerName || 'Authorization'
    headers[headerName] = buildAuthHeaderValue(token, auth)
  }

  return headers
}
