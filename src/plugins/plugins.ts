import { resolvePathSync } from 'mlly'
import type { UnpluginOptions } from 'unplugin'
import type { MovkUIOptions } from '../unplugin'

const MOVK_PLUGINS_VIRTUAL = 'virtual:movk-plugins'

/**
 * 把 `@movk/nuxt/vue-plugin` 解析为 virtual:movk-plugins。
 * install(app)：先链入 @nuxt/ui 的 vue-plugin，再按需安装 API、主题与 zod 插件。
 */
export default function MovkPluginsPlugin(options: MovkUIOptions): UnpluginOptions {
  const themePath = resolvePathSync('../runtime/vue/plugins/theme', {
    extensions: ['.ts', '.mjs', '.js'],
    url: import.meta.url
  })
  const zodPath = resolvePathSync('../runtime/vue/plugins/zod', {
    extensions: ['.ts', '.mjs', '.js'],
    url: import.meta.url
  })
  const apiPath = options.api && resolvePathSync('../runtime/vue/plugins/api', {
    extensions: ['.ts', '.mjs', '.js'],
    url: import.meta.url
  })
  const themeEnabled = options.theme?.enabled !== false
  const zodEnabled = !!options.zod

  return {
    name: 'movk:plugins',
    enforce: 'pre',
    resolveId(id) {
      if (id === '@movk/nuxt/vue-plugin') return MOVK_PLUGINS_VIRTUAL
    },
    loadInclude: id => id === MOVK_PLUGINS_VIRTUAL,
    load(id) {
      if (id !== MOVK_PLUGINS_VIRTUAL) return
      return [
        `import nuxtUIPlugin from '@nuxt/ui/vue-plugin'`,
        apiPath ? `import apiPlugin from ${JSON.stringify(apiPath)}` : '',
        themeEnabled ? `import movkThemePlugin from ${JSON.stringify(themePath)}` : '',
        zodEnabled ? `import movkZodPlugin from ${JSON.stringify(zodPath)}` : '',
        `export default {`,
        `  install(app, pluginOptions = {}) {`,
        `    app.use(nuxtUIPlugin, pluginOptions)`,
        apiPath ? `    app.use(apiPlugin, pluginOptions.api)` : '',
        themeEnabled ? `    app.use(movkThemePlugin)` : '',
        zodEnabled ? `    app.use(movkZodPlugin, pluginOptions.zod)` : '',
        `  }`,
        `}`
      ].filter(Boolean).join('\n')
    }
  } satisfies UnpluginOptions
}
