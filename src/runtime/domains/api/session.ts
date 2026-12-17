import type { useNuxtApp } from '#imports'
import { useUserSession } from '#build/movk-session'

/** movk 用到的 nuxt-auth-utils 会话能力子集 */
interface UserSessionLike {
  session?: { value?: unknown }
  clear?: () => Promise<void>
  fetch?: () => Promise<void>
}

// Nuxt 在服务端用 callAsync 包装返回值。同步组合式函数的结果须在回调内取得。
export function resolveInContext<T>(app: ReturnType<typeof useNuxtApp>, resolve: () => T): T | null {
  let value: T | null = null
  app.runWithContext(() => {
    try {
      value = resolve()
    }
    catch {
      value = null
    }
  })
  return value
}

function isSession(value: unknown): value is UserSessionLike {
  return !!value && typeof value === 'object'
    && (!('clear' in value) || typeof value.clear === 'function')
    && (!('fetch' in value) || typeof value.fetch === 'function')
}

export function getUserSession(nuxtApp: ReturnType<typeof useNuxtApp>): UserSessionLike | null {
  const session = useUserSession && resolveInContext(nuxtApp, useUserSession)
  return isSession(session) ? session : null
}
