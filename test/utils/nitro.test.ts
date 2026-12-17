import { expect, it } from 'vitest'
import { inlineRuntimeDependencies } from '../../src/utils/nitro'

it('内联主题依赖的内部文件，仅在启用 Zod 时内联语言包', () => {
  const config: { externals?: { inline?: unknown[] } } = {}
  inlineRuntimeDependencies(config, false)
  expect(config.externals?.inline).toEqual(['tailwind-variants/'])
  inlineRuntimeDependencies(config, true)
  expect(config.externals?.inline).toEqual(['tailwind-variants/', 'zod/'])
})

it('保留项目已有规则并避免重复追加', () => {
  const customRule = /custom-pkg/
  const config = { externals: { inline: [customRule, 'zod/'] } }
  inlineRuntimeDependencies(config, true)
  inlineRuntimeDependencies(config, true)
  expect(config.externals.inline).toEqual([customRule, 'zod/', 'tailwind-variants/'])
})
