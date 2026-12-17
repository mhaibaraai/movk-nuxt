import './assets/css/main.css'
import { createApp, defineComponent, ref } from 'vue'
import { createRouter, createWebHistory } from 'vue-router'
import type { RouteRecordRaw } from 'vue-router'
import movkVuePlugin from '@movk/nuxt/vue-plugin'
import { endpoints } from '../../endpoints'
import { demoTokenKey } from './session'
import App from './App.vue'

// Nuxt 会话页使用服务端专属能力，Vue 使用本地凭据回调示例。
const playPages = import.meta.glob([
  '../../play/app/pages/**/*.vue',
  '!../../play/app/pages/api/auth.vue'
])
const localPages = import.meta.glob('./pages/**/*.vue')

function toRoutePath(file: string): string {
  const name = file.match(/\/pages(.*)\.vue$/)![1].toLowerCase()
  return name === '/index' ? '/' : name
}

const routeMap = new Map<string, RouteRecordRaw>()
for (const [file, component] of Object.entries(playPages)) {
  const path = toRoutePath(file)
  routeMap.set(path, { path, component })
}
for (const [file, component] of Object.entries(localPages)) {
  const path = toRoutePath(file)
  routeMap.set(path, { path, component })
}

const router = createRouter({
  routes: [...routeMap.values()],
  history: createWebHistory()
})

// 纯 Vite CSR 下 ClientOnly 退化为透传，补齐复用 Nuxt 演示页所需的全局组件
const ClientOnly = defineComponent({
  name: 'ClientOnly',
  setup(_, { slots }) {
    return () => slots.default?.()
  }
})

const demoToken = ref<string | null>(null)

createApp(App)
  .provide(demoTokenKey, demoToken)
  .component('ClientOnly', ClientOnly)
  .use(router)
  .use(movkVuePlugin, {
    api: {
      endpoints,
      auth: {
        getToken: () => demoToken.value,
        onUnauthorized: () => { demoToken.value = null }
      }
    }
  })
  .mount('#app')
