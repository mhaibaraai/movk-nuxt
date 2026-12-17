import { fileURLToPath } from 'node:url'
import { join, normalize } from 'pathe'
import { globSync } from 'tinyglobby'
import { defu } from 'defu'
import { createUnplugin } from 'unplugin'
import type { UnpluginOptions } from 'unplugin'
import type { Options as ComponentsOptions } from 'unplugin-vue-components/types'
import { NuxtUIPlugin } from '@nuxt/ui/unplugin'
import type { NuxtUIOptions } from '@nuxt/ui/unplugin'

import type { ModuleOptions } from './module'
import MovkEnvironmentPlugin from './plugins/environment'
import MovkTemplatePlugin from './plugins/templates'
import MovkAppConfigPlugin from './plugins/app-config'
import MovkPluginsPlugin from './plugins/plugins'
import MovkFontPlugin from './plugins/font'
import MovkCompatPlugin from './plugins/compat'
import { formatMissingCollections, resolveMovkIcons } from './utils/icons'
import { includeMovkUiComponents } from './utils/ui-components'

export interface MovkUIOptions extends Pick<ModuleOptions, 'prefix' | 'theme' | 'icon' | 'zod'> {
  /** 按需注册浏览器 API 客户端及组合式函数 */
  api?: boolean
  /** 站点信息，注入 app.config.movkSite；name 作为主题 localStorage key 前缀 */
  site?: { url?: string, name?: string, description?: string }
  /**
   * Nuxt UI 配置项
   * @see https://ui.nuxt.com/docs/getting-started/installation/vue#options
   */
  ui?: Partial<NuxtUIOptions>
}

export const runtimeDir = normalize(fileURLToPath(new URL('./runtime', import.meta.url)))

export { UI_COMPONENTS } from './utils/ui-components'

/** movk 在 vue 模式自动导入的非服务端 composables 及其公开导出，对齐 Nuxt addImportsDir 的导出面 */
const MOVK_COMPOSABLES: Record<string, readonly string[]> = {
  useAutoForm: ['useAutoForm', 'defineControl', 'DEFAULT_CONTROLS', 'getAutoFormMetadata'],
  useTheme: ['useTheme'],
  useDateFormatter: ['useDateFormatter', 'CalendarDate'],
  useMessageBox: ['useMessageBox'],
  useMovkLocale: ['useMovkLocale', 'extendMovkLocale']
}

/**
 * Vue 模式没有 `icon:clientBundleIcons` 钩子，只能经 `ui.icon.clientBundle.icons` 下发；
 * 该通道在图标集缺失时会让 build 抛错，故必须先按可解析性过滤。
 */
function resolveMovkClientBundleIcons(options: MovkUIOptions): string[] {
  if (options.icon?.clientBundle === false) return []

  const { icons, missing } = resolveMovkIcons(runtimeDir, {
    theme: options.theme?.enabled !== false,
    paths: [options.ui?.root || process.cwd()]
  })

  const { warn } = formatMissingCollections(missing)
  if (warn) console.warn(`[movk] ${warn}`)

  return icons
}

function createMovkComponentSource(cwd: string, prefix: string, ignore: string[] = []) {
  const files = globSync('**/*.vue', { cwd, ignore: ignore.filter(Boolean) })
  const paths = new Map(files.map((c) => {
    const componentName = `${prefix}${c.split('/').pop()?.replace(/\.vue$/, '')}`
    return [componentName, c] as const
  }))

  return {
    resolve: (componentName: string) => {
      const relativePath = paths.get(componentName)
      if (!relativePath) return
      return { name: 'default', from: join(cwd, relativePath) }
    }
  }
}

export const MovkPlugin = createUnplugin<MovkUIOptions | undefined>((_options = {}, meta) => {
  const options = defu(_options, { prefix: 'M', theme: { enabled: true } }) as MovkUIOptions & { prefix: string }

  const componentIgnore = options.theme?.enabled === false ? ['theme-picker/**'] : []
  const movkComponents = createMovkComponentSource(join(runtimeDir, 'components'), options.prefix, componentIgnore)

  // @nuxt/ui 的 unplugin 配置从 ui 透传，并补齐 Movk 的自动导入、图标和组件依赖。
  const ui = options.ui || {}
  const movkIcons = resolveMovkClientBundleIcons(options)
  const uiOptions = defu(
    {
      prefix: 'U', // movk 强制 U 前缀（U* shim 依赖），不可被 ui.prefix 覆盖
      scanPackages: ['@movk/nuxt'],
      // movk 组件与内置图标集的图标进构建期图标包（ui.icon.clientBundle 为 false 时整体让位）
      icon: movkIcons.length ? defu(ui.icon, { clientBundle: { icons: movkIcons } }) : ui.icon,
      // 把 movk 非服务端 composables 注入 @nuxt/ui 的 unplugin-auto-import 单实例（避免第二实例）
      autoImport: ui.autoImport === false
        ? false
        : defu(ui.autoImport, {
            // 对齐 Nuxt：允许在 <template> 内使用自动导入（如复用页里 :data="makePeople(30)"）
            vueTemplate: true,
            imports: [
              ...Object.entries(MOVK_COMPOSABLES).map(([from, names]) => ({
                from: join(runtimeDir, 'composables', from),
                imports: [...names]
              })),
              ...options.api
                ? [
                    { from: join(runtimeDir, 'vue/plugins/api'), imports: ['useApi'] },
                    { from: join(runtimeDir, 'vue/composables/useApiFetch'), imports: ['useApiFetch', 'useLazyApiFetch', 'useClientApiFetch'] },
                    ...['useApiStream', 'useUploadWithProgress', 'useDownloadWithProgress'].map(name => ({
                      from: join(runtimeDir, 'composables', name), imports: [name]
                    }))
                  ]
                : []
            ]
          }),
      // movk 组件解析器注入 @nuxt/ui 的 unplugin-vue-components（defu 数组拼接），避免第二个实例触发重复检测
      components: ui.components === false
        ? false
        : defu(ui.components, { resolvers: [(name: string) => movkComponents.resolve(name)] } as ComponentsOptions)
    },
    ui
  )

  const detection = uiOptions.experimental?.componentDetection
  if (detection) {
    uiOptions.experimental = {
      ...uiOptions.experimental,
      componentDetection: includeMovkUiComponents(detection)
    }
  }

  const uiPlugins = NuxtUIPlugin.raw(uiOptions as NuxtUIOptions, meta) as UnpluginOptions | UnpluginOptions[]

  return [
    MovkEnvironmentPlugin(options),
    MovkAppConfigPlugin(options),
    ...(Array.isArray(uiPlugins) ? uiPlugins : [uiPlugins]),
    MovkTemplatePlugin(options),
    MovkFontPlugin(options),
    MovkPluginsPlugin(options),
    MovkCompatPlugin()
  ].flat(1) as UnpluginOptions[]
})
