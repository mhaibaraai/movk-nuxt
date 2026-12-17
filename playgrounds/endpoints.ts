import type { ApiEndpointPublicConfig } from '@movk/nuxt'

export const endpoints = {
  default: { baseURL: '/api' },
  v2: { baseURL: '/api/demo/v2' },
  mutation: {
    baseURL: '/api/demo',
    toast: { success: { methods: ['POST', 'PUT', 'PATCH', 'DELETE'] } }
  },
  raw: {
    baseURL: '/api/demo/raw',
    response: { businessCheck: false, unwrap: false }
  }
} satisfies Record<string, ApiEndpointPublicConfig>
