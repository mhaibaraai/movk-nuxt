import type { ApiInstance } from '../types/api'
import { useNuxtApp } from '#app'

export function useApi(): ApiInstance {
  return useNuxtApp().$api
}
