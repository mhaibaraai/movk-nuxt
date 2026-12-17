import type { ApiRuntime } from './runtime'
import type { ApiAuthConfig } from '../../types/api'
import { getPath } from '@movk/core'
import { createError, isNuxtError, navigateTo, tryUseNuxtApp, useToast, useNuxtApp, useRuntimeConfig } from '#imports'
import { getUserSession, resolveInContext } from './session'

export function useApiContext() {
  const app = useNuxtApp()
  return { runtime: createNuxtRuntime(app), api: app.$api, publicConfig: useRuntimeConfig().public.movkApi }
}

type NuxtApp = ReturnType<typeof useNuxtApp>

// 请求拦截器在 await 之后执行，SSR 下已无 Nuxt 上下文，必须使用创建客户端时捕获的 nuxtApp
function getTokenFromSession(tokenPath: string, nuxtApp: NuxtApp): string | null {
  let sessionData: unknown
  try {
    sessionData = getUserSession(nuxtApp)?.session?.value
  }
  catch {
    return null
  }
  if (!sessionData) return null

  return (getPath(sessionData as Record<string, unknown>, tokenPath) as string) || null
}

function getTokenFromPublicRuntimeConfig(tokenPath: string, nuxtApp: NuxtApp): string | null {
  try {
    return (getPath(nuxtApp.$config.public, tokenPath) as string) || null
  }
  catch {
    return null
  }
}

function readToken(auth: ApiAuthConfig, nuxtApp: NuxtApp) {
  return auth.tokenSource === 'public-runtime-config'
    ? getTokenFromPublicRuntimeConfig(auth.tokenPath || 'apiToken', nuxtApp)
    : getTokenFromSession(auth.sessionTokenPath || 'token', nuxtApp)
}

async function handleUnauthorized(authConfig: ApiAuthConfig, nuxtApp: NuxtApp): Promise<void> {
  const unauthorizedConfig = authConfig.unauthorized
  if (!unauthorizedConfig) return

  if (unauthorizedConfig.clearSession) {
    const userSession = getUserSession(nuxtApp)
    if (userSession?.clear) {
      try {
        await userSession.clear()
        await userSession.fetch?.()
      }
      catch { /* session not available */ }
    }
  }

  if (unauthorizedConfig.redirect) {
    const loginPath = unauthorizedConfig.loginPath || '/login'
    await nuxtApp.runWithContext(() => navigateTo(loginPath))
  }
}

// useToast 依赖 useState，需 nuxtApp.runWithContext 恢复 Nuxt 上下文（vueApp 版只恢复 Vue 上下文，SSR 拦截器中会触发 NUXT_E1001）；
// 未传入时用 tryUseNuxtApp，无上下文返回 null 而非抛错
export function getToast(nuxtApp: NuxtApp | null = tryUseNuxtApp()): ReturnType<typeof useToast> | null {
  return nuxtApp ? resolveInContext(nuxtApp, useToast) : null
}

export function createNuxtRuntime(app: NuxtApp): ApiRuntime {
  return {
    readToken: auth => readToken(auth, app),
    // 服务端写入通知队列会让客户端首屏比服务端多出 Toast 节点。
    getToast: () => app.ssrContext ? null : getToast(app),
    onRequest: context => app.callHook('movk:api:request', context),
    onResponse: context => app.callHook('movk:api:response', context),
    onError: (context, error) => app.callHook('movk:api:error', context, error),
    async onUnauthorized(context, auth) {
      const result = { handled: false }
      await app.callHook('movk:api:unauthorized', context, result)
      if (!result.handled) await handleUnauthorized(auth, app)
      return result.handled
    }
  }
}

export function getFetch() {
  // Nitro 在运行时提供 ofetch 实例，额外的路由类型只用于 Nuxt 公开入口。
  return $fetch as unknown as import('ofetch').$Fetch
}

export { createError, isNuxtError as isPlatformError }
