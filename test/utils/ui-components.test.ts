import { readdirSync, readFileSync } from 'node:fs'
import { join, relative } from 'node:path'
import { fileURLToPath } from 'node:url'
import { describe, expect, it } from 'vitest'
import { UI_COMPONENTS } from '../../src/utils/ui-components'

const runtimeRoot = fileURLToPath(new URL('../../src/runtime', import.meta.url))
const BUILTIN_COMPONENTS = new Set(['Transition', 'Teleport', 'KeepAlive', 'Suspense', 'Slot'])

function walk(dir: string, exts: string[]): string[] {
  const results: string[] = []
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const full = join(dir, entry.name)
    if (entry.isDirectory()) results.push(...walk(full, exts))
    else if (exts.some(ext => full.endsWith(ext))) results.push(full)
  }
  return results
}

describe('runtime UI component imports guardrail', () => {
  it('all PascalCase components used in runtime .vue templates are explicitly imported in script', () => {
    const violations: string[] = []

    for (const file of walk(runtimeRoot, ['.vue'])) {
      const source = readFileSync(file, 'utf8')
      const templateIdx = source.indexOf('<template>')
      if (templateIdx === -1) continue

      const script = source.slice(0, templateIdx)
      const template = source.slice(templateIdx)
      const tags = [...new Set([...template.matchAll(/<([A-Z][A-Za-z0-9]*)\b/g)].map(m => m[1]!))]
        .filter(tag => !BUILTIN_COMPONENTS.has(tag))

      const missing = tags.filter(tag => !new RegExp(`\\b${tag}\\b`).test(script))
      if (missing.length > 0) {
        violations.push(`${relative(runtimeRoot, file)}: 缺少显式导入 ${missing.join(', ')}（请从 '#components' 导入）`)
      }
    }

    expect(violations).toEqual([])
  })

  it('all U* components imported from #components are registered in UI_COMPONENTS', () => {
    const registered = new Set<string>(UI_COMPONENTS)
    const missing = new Set<string>()

    for (const file of walk(runtimeRoot, ['.vue', '.ts'])) {
      const source = readFileSync(file, 'utf8')
      for (const match of source.matchAll(/import\s*\{([^}]+)\}\s*from\s*['"]#components['"]/g)) {
        const names = match[1]!
          .split(',')
          .map(part => part.trim().split(/\s+as\s+/)[0]?.trim())
          .filter((name): name is string => !!name && /^U[A-Z]/.test(name))

        for (const name of names) {
          if (!registered.has(name)) {
            missing.add(`${name} (${relative(runtimeRoot, file)})`)
          }
        }
      }
    }

    expect(
      [...missing],
      '请在 src/utils/ui-components.ts 的 UI_COMPONENTS 中补登缺失组件'
    ).toEqual([])
  })
})
