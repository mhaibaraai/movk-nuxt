// 在 pnpm 工作区中，Nitro 2 无法从这些内部文件反推包导出，导致 SSR 入口引用工作区的相对路径。
export function inlineRuntimeDependencies(config: { externals?: { inline?: unknown[] } }, zod: boolean): void {
  config.externals ??= {}
  const inline = config.externals.inline ??= []
  const paths = zod ? ['tailwind-variants/', 'zod/'] : ['tailwind-variants/']
  for (const path of paths) {
    if (!inline.includes(path)) inline.push(path)
  }
}
