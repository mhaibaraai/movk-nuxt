import type { MovkApiFullConfig } from './runtime/types/api/module'
import type { MovkZodOptions } from './runtime/types/zod-config'
import type { MovkFontFamily, ThemeFontOption } from './runtime/domains/theme/theme-font'
import type { ModuleOptions as UiModuleOptions } from '@nuxt/ui'
import type { ModuleOptions as SiteConfigOptions } from 'nuxt-site-config'
import type { SiteConfigInput } from 'nuxt-site-config/kit'
import type { ModuleDependencies, Nuxt, NuxtModule } from 'nuxt/schema'
import {
  addComponentsDir,
  addImportsDir,
  addPlugin,
  createResolver,
  defineNuxtModule,
  useLogger
} from '@nuxt/kit'
import { defu } from 'defu'
import { name, peerDependencies, version } from '../package.json'
import { addTemplates } from './templates'
import { getPackageJsonMetadata } from './runtime/utils/meta'
import { kebabCase } from 'scule'
import { updateSiteConfig } from 'nuxt-site-config/kit'
import { checkMovkCss } from './utils/css'
import { defaultOptions, getDefaultApiConfig } from './utils/defaults'
import { formatMissingCollections, resolveMovkIcons } from './utils/icons'
import { addTheme } from './utils/theme'
import { includeMovkUiComponents } from './utils/ui-components'
import { inlineRuntimeDependencies } from './utils/nitro'
import { optimizeZodLocalesInVite } from './utils/zod'

export * from './runtime/types'

interface NuxtWithExtra {
  options: Nuxt['options'] & {
    ui?: UiModuleOptions
    site?: SiteConfigOptions
    movk?: ModuleOptions
  }
}

type StrictUiTheme = {
  [K in keyof NonNullable<UiModuleOptions['theme']>]?: Exclude<NonNullable<UiModuleOptions['theme']>[K], null>
}

export interface ModuleOptions {
  /**
   * 组件前缀
   * @defaultValue 'M'
   */
  prefix?: string
  /** API 模块配置 */
  api?: MovkApiFullConfig
  /**
   * zod 校验文案本地化。全局配置使用固定语言或 fallback，当前应用的表单可另外覆盖错误映射
   * @defaultValue false
   */
  zod?: MovkZodOptions | false
  /** 图标模块配置 */
  icon?: {
    /**
     * 是否把 movk 组件与内置图标集用到的图标注入 `@nuxt/icon` 的构建期图标包。
     * 关闭后这些图标改为运行时按需请求
     * @defaultValue true
     * @see https://ui.nuxt.com/docs/getting-started/integrations/icons/nuxt
     */
    clientBundle?: boolean
  }
  /** 主题模块配置 */
  theme?: {
    /**
     * 是否启用主题模块（appConfig 默认值、theme plugin、ThemePicker 组件）
     * @defaultValue true
     */
    enabled?: boolean
    /**
     * Define the color aliases available for components
     * @defaultValue `['primary', 'secondary', 'success', 'info', 'warning', 'error']`
     * @see https://ui.nuxt.com/docs/getting-started/installation/nuxt#themecolors
     */
    colors?: StrictUiTheme['colors']
    /**
     * The default variants to use for components
     * @defaultValue 'nuxt.options.ui.theme.defaultVariants'
     * @see https://ui.nuxt.com/docs/getting-started/installation/nuxt#themedefaultvariants
     */
    defaultVariants?: StrictUiTheme['defaultVariants']
    /**
     * Prefix for Tailwind CSS utility classes
     * @defaultValue 'nuxt.options.ui.theme.prefix'
     * @see https://ui.nuxt.com/docs/getting-started/installation/nuxt#themeprefix
     * @example 'tw'
     */
    prefix?: StrictUiTheme['prefix']
    /**
     * 全局字体。内置字体给名字即可，模块在构建期注入样式表与带中文回退栈的 `--font-sans`；
     * 自托管字体用 `{ name, href }` 形式补上入口 CSS 地址。
     * 缺省时不注入 `--font-sans`，字体由项目 CSS 的 `@theme` 决定
     * @example 'Alibaba PuHuiTi'
     * @see https://github.com/mhaibaraai/movk-fonts
     */
    font?: MovkFontFamily | (string & {}) | ThemeFontOption
    /**
     * 默认圆角（单位 rem）。缺省时不注入 `--ui-radius`，
     * 沿用 `@nuxt/ui` 的默认值或项目 CSS 的声明
     * @example 0.5
     */
    radius?: number
    /** ThemePicker 圆角可选项 */
    radiuses?: number[]
    /** ThemePicker neutral 颜色可选项 */
    neutralColors?: string[]
  }
}

/**
 * `@nuxt/ui` 在自己的 `moduleDependencies` 里读 `nuxt.options.ui.fonts` 决定是否登记 `@nuxt/fonts`，
 * 而依赖表的 `defaults` 要等依赖全部收集完才合并进 `nuxt.options`，届时已晚，只能在此直接置位。
 */
function resolveModuleDependencies(nuxt: Nuxt): ModuleDependencies {
  const { options } = nuxt as NuxtWithExtra
  const ui = (options.ui ??= {})
  ui.fonts ??= false

  return {
    '@nuxt/image': { version: '>=2.0.0' },
    '@nuxt/ui': { version: peerDependencies['@nuxt/ui'] },
    '@vueuse/nuxt': { version: '>=14.2.1' },
    ...(usesSessionAuth(options.movk?.api) && { 'nuxt-auth-utils': { version: '>=0.5.29' } }),
    'nuxt-site-config': { version: '^5.0.3' }
  }
}

/**
 * 按需登记 nuxt-auth-utils，因为它的插件会在 SSR 时读取会话并依赖会话密钥。
 */
function usesSessionAuth(api?: MovkApiFullConfig): boolean {
  if (!api || api.enabled === false) return false
  const { endpoints, auth } = getDefaultApiConfig(api).publicConfig
  return Object.values(endpoints).some(({ auth: endpointAuth }) =>
    (endpointAuth?.enabled ?? auth.enabled)
    && (endpointAuth?.tokenSource ?? auth.tokenSource) === 'session')
}

// 显式标注类型：函数形态的 moduleDependencies 引入 Nuxt，而 nuxt.options 经模块增强反向引用本模块，
// 交给推断会让默认导出成环（TS7022）
const movkModule: NuxtModule<ModuleOptions> = defineNuxtModule<ModuleOptions>({
  meta: {
    name,
    version,
    configKey: 'movk',
    compatibility: { nuxt: '^4.6.4' }
  },
  defaults: defaultOptions,
  moduleDependencies: resolveModuleDependencies,
  async setup(options, nuxt) {
    const { resolve } = createResolver(import.meta.url)

    nuxt.options.movk = options
    nuxt.options.alias['#movk'] = resolve('./runtime')

    // movk 组件层内部渲染、但消费方通常不会直接书写的 @nuxt/ui 组件,需向 componentDetection 声明,
    // 否则其主题类(如 Table 的 min-w-full)不会被 @source 扫描生成。复用组件层导入清单,去 U 前缀。
    const uiOptions = (nuxt as NuxtWithExtra).options
    const ui = (uiOptions.ui ??= {})
    const experimental = (ui.experimental ??= {})
    const detection = experimental.componentDetection
    if (detection) {
      experimental.componentDetection = includeMovkUiComponents(detection)
    }

    const componentIgnore: string[] = []
    if (options.theme?.enabled === false) {
      componentIgnore.push('theme-picker/**')
    }

    addComponentsDir({
      path: resolve('runtime/components'),
      prefix: options.prefix,
      pathPrefix: false,
      ignore: componentIgnore
    })

    addImportsDir(resolve('runtime/composables'))

    // 走 icon:clientBundleIcons 而非 icon.clientBundle.icons：前者归入 extraIcons，图标集缺失时
    // 静默回退运行时加载；后者归入 userIcons，缺失会让消费方 build 直接失败
    if (options.icon?.clientBundle !== false) {
      nuxt.hook('icon:clientBundleIcons', (icons) => {
        const { icons: bundled, missing } = resolveMovkIcons(resolve('runtime'), {
          theme: options.theme?.enabled !== false,
          paths: [nuxt.options.rootDir, nuxt.options.workspaceDir].filter(Boolean)
        })

        for (const icon of bundled) {
          icons.add(icon)
        }

        const logger = useLogger('movk')
        const { warn, debug } = formatMissingCollections(missing)
        if (warn) logger.warn(warn)
        if (debug) logger.debug(debug)
      })
    }

    const apiConfig = options.api ?? {}
    if (apiConfig.enabled !== false) {
      const { publicConfig, privateConfig } = getDefaultApiConfig(apiConfig)

      nuxt.options.runtimeConfig.movkApi = privateConfig as typeof nuxt.options.runtimeConfig.movkApi
      nuxt.options.runtimeConfig.public.movkApi = publicConfig as typeof nuxt.options.runtimeConfig.public.movkApi

      addPlugin({ src: resolve('runtime/plugins/api.factory'), mode: 'all' })
    }

    if (options.zod) {
      addPlugin({ src: resolve('runtime/plugins/zod'), mode: 'all' })
      optimizeZodLocalesInVite(nuxt.options.vite)
    }

    nuxt.hook('nitro:config', (nitroConfig) => {
      inlineRuntimeDependencies(nitroConfig, !!options.zod)
    })

    const meta = await getPackageJsonMetadata(nuxt.options.rootDir)

    nuxt.hook('modules:done', async () => {
      const site = defu((nuxt as NuxtWithExtra).options.site, {
        name: kebabCase(meta.name || '') || 'movk',
        description: meta.description,
        debug: false
      })

      updateSiteConfig(site as SiteConfigInput)

      const uiTheme = (nuxt as NuxtWithExtra).options.ui?.theme
      const themeDefaults: StrictUiTheme = {
        prefix: uiTheme?.prefix ?? undefined,
        colors: uiTheme?.colors ?? undefined,
        defaultVariants: uiTheme?.defaultVariants ?? undefined
      }

      options.theme = defu(options.theme || {}, themeDefaults)

      addTheme(nuxt, resolve, options.theme)
      await addTemplates(options, nuxt)
      await checkMovkCss(nuxt)
    })

    nuxt.hook('prepare:types', ({ references }) => {
      references.push({ path: resolve('./runtime/types/app.config.d.ts') })
    })
  }
})

export default movkModule
