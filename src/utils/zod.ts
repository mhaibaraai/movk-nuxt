import type { MovkZodOptions } from '../runtime/types/zod-config'
import type { ResolvedZodOptions } from '../runtime/domains/zod/apply'
import { resolveZodLocale } from '../runtime/domains/zod/locale-map'

export const ZOD_LOCALE_NITRO_INLINE = ['zod/'] as const

/**
 * Vite 8 SSR 会将 `zod/locales` 解析为物理绝对路径，Nitro 2 的 `node-externals`
 * 对其及内部子路径（`zod/v4/locales`、`zod/v4/core` 等）反推 exports 失败后会输出损坏的相对路径；
 * 通过 `'zod/'` 字符串 inline 规则统一内联 `zod` 及其子路径（同时避免与 `zod-*` 包误匹配及双实例问题）。
 */
export function inlineZodLocalesInNitro(nitroConfig: { externals?: { inline?: unknown[] } }): void {
  nitroConfig.externals ??= {}
  nitroConfig.externals.inline ??= []

  for (const id of ZOD_LOCALE_NITRO_INLINE) {
    if (!nitroConfig.externals.inline.includes(id)) {
      nitroConfig.externals.inline.push(id)
    }
  }
}

/** 将 `zod/locales` 加入 Vite 开发期预构建列表，避免首次加载虚拟模板时触发依赖重优化 */
export function optimizeZodLocalesInVite(viteConfig: { optimizeDeps?: { include?: string[] } }): void {
  viteConfig.optimizeDeps ??= {}
  viteConfig.optimizeDeps.include ??= []

  if (!viteConfig.optimizeDeps.include.includes('zod/locales')) {
    viteConfig.optimizeDeps.include.push('zod/locales')
  }
}

export interface ResolvedZodSetup {
  options: ResolvedZodOptions
  /** 需要从 `zod/locales` 具名导入的语言 */
  imports: string[]
  /** 无法映射到 zod 语言的 locale code */
  unresolved: string[]
}

function resolveRequiredInputs(required: MovkZodOptions['required']): ResolvedZodOptions['requiredInputs'] {
  if (required === false) return false
  if (typeof required === 'object') return required.inputs ?? [undefined]
  return [undefined]
}

/** 归一化 `zod` 模块选项，并算出需要打包的 zod 语言 */
export function resolveZodOptions(zod: MovkZodOptions, available: readonly string[]): ResolvedZodSetup {
  const fallback = zod.fallback ?? 'en'
  const localeMap = zod.localeMap ?? {}
  const codes = zod.locale === 'auto'
    ? [...(zod.locales ?? []), fallback]
    : [zod.locale, fallback]

  const resolved = codes.map(code => ({ code, name: resolveZodLocale(code, available, localeMap) }))

  return {
    options: {
      locale: zod.locale,
      fallback,
      localeMap,
      requiredInputs: resolveRequiredInputs(zod.required),
      label: zod.label ?? true,
      jitless: zod.jitless ?? false
    },
    imports: [...new Set(resolved.map(item => item.name).filter((name): name is string => !!name))],
    unresolved: resolved.filter(item => !item.name).map(item => item.code)
  }
}

function serializeOptions(options: ResolvedZodOptions): string {
  const { requiredInputs, ...rest } = options
  const inputs = requiredInputs === false
    ? 'false'
    : `[${requiredInputs.map(value => value === undefined ? 'undefined' : JSON.stringify(value)).join(', ')}]`
  return JSON.stringify(rest, null, 2).replace(/\n\}$/, `,\n  "requiredInputs": ${inputs}\n}`)
}

/** `#build/movk-zod` 模板内容：只具名导入用到的 zod 语言，避免打包全部语言 */
export function generateZodTemplate(setup: Pick<ResolvedZodSetup, 'options' | 'imports'> | undefined): string {
  if (!setup) {
    return 'export const zodLocales = {}\nexport const zodOptions = undefined\n'
  }

  const names = setup.imports.join(', ')
  return [
    `import { ${names} } from 'zod/locales'`,
    '',
    `export const zodLocales = { ${names} }`,
    `export const zodOptions = ${serializeOptions(setup.options)}`,
    ''
  ].join('\n')
}
