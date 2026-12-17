import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import movk from '@movk/nuxt/vite'

export default defineConfig({
  publicDir: '../play/public',
  server: {
    proxy: {
      // 页面与后端共用 /api 前缀，只代理示例接口。
      '^/api/(demo/|profile|people|stream/|download/|upload)': {
        target: 'http://localhost:3000',
        timeout: 30000,
        proxyTimeout: 30000
      }
    }
  },
  plugins: [
    vue(),
    movk({
      api: true,
      theme: { font: 'Alibaba PuHuiTi' },
      zod: { locale: 'zh-CN' },
      // 复用 Nuxt playground（playgrounds/play）的演示组件与 composables
      ui: {
        components: {
          dirs: ['../play/app/components']
        },
        autoImport: {
          dirs: ['../play/app/composables'],
          imports: ['vue']
        }
      }
    })
  ]
})
