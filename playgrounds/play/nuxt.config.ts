import { endpoints } from '../endpoints'

export default defineNuxtConfig({
  modules: ['@movk/nuxt'],

  devtools: { enabled: true },

  css: ['~/assets/css/main.css'],

  ui: {
    experimental: {
      componentDetection: true
    }
  },

  compatibilityDate: '2026-06-30',

  vite: {
    optimizeDeps: {
      include: [
        '@internationalized/date',
        '@movk/core',
        '@tanstack/vue-table',
        'tailwind-variants',
        'tailwindcss/colors',
        'zod'
      ]
    }
  },

  icon: {
    clientBundle: {
      scan: { globInclude: ['**/*.{vue,jsx,tsx,ts,md,mdc,mdx,yml,yaml}'] }
    }
  },

  movk: {
    theme: {
      font: 'Alibaba PuHuiTi'
    },
    zod: {
      locale: 'auto',
      locales: ['zh-CN']
    },
    api: {
      endpoints,
      auth: {
        enabled: true,
        sessionTokenPath: 'token',
        unauthorized: {
          redirect: false,
          clearSession: true
        }
      }
    }
  }
})
