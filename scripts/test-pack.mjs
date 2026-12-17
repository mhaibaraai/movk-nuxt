import { execFileSync, spawn } from 'node:child_process'
import { mkdirSync, mkdtempSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { createServer } from 'node:net'
import { tmpdir } from 'node:os'
import { dirname, join, resolve } from 'node:path'

const root = mkdtempSync(join(tmpdir(), 'movk-pack-'))
const versionOf = path => JSON.parse(readFileSync(new URL(path, import.meta.url), 'utf8')).version

function run(program, args, cwd, stdio = 'inherit') {
  return execFileSync(program, args, { cwd, stdio, encoding: 'utf8' })
}

function allocatePort() {
  return new Promise((resolvePort, reject) => {
    const server = createServer()
    server.once('error', reject)
    server.listen(0, '127.0.0.1', () => {
      const address = server.address()
      const port = typeof address === 'object' && address ? address.port : 0
      server.close(() => resolvePort(port))
    })
  })
}

async function verifyNuxtServerSsr(nuxtDir) {
  const entry = readFileSync(join(nuxtDir, '.output/server/chunks/virtual/entry.mjs'), 'utf8')
  if (/from ['"]\.\.\/[^'"]*(?:zod|tailwind-variants)/.test(entry)) {
    throw new Error('The Nitro server entry contains a broken relative import to a runtime dependency.')
  }

  const port = await allocatePort()
  const child = spawn(process.execPath, ['.output/server/index.mjs'], {
    cwd: nuxtDir,
    env: { ...process.env, HOST: '127.0.0.1', PORT: String(port) },
    stdio: ['ignore', 'pipe', 'pipe']
  })
  let stderr = ''
  child.stderr.on('data', (chunk) => {
    stderr += String(chunk)
  })

  try {
    let response
    for (let attempt = 0; attempt < 30; attempt++) {
      if (child.exitCode !== null) {
        throw new Error(`Nitro server exited early (${child.exitCode}): ${stderr}`)
      }
      try {
        response = await fetch(`http://127.0.0.1:${port}/`, { signal: AbortSignal.timeout(10000) })
        break
      }
      catch {
        await new Promise(r => setTimeout(r, 200))
      }
    }
    if (!response) {
      throw new Error(`Nitro server did not respond in time: ${stderr}`)
    }
    const body = await response.text()
    if (response.status !== 200) {
      throw new Error(`Nitro SSR returned HTTP ${response.status}: ${body}\n${stderr}`)
    }
    if (!body.includes('>Packaged API</p>')) {
      throw new Error('The packaged API client did not render the unwrapped server response.')
    }
    if (!body.includes('Nov 20, 2026')) {
      throw new Error('The Nitro SSR response did not render the packaged calendar control.')
    }
  }
  finally {
    child.kill('SIGTERM')
  }
}

function fixture(name, dependencies, files) {
  const directory = join(root, name)
  mkdirSync(directory)
  for (const [file, content] of Object.entries({
    'package.json': JSON.stringify({ name, private: true, type: 'module', dependencies }),
    'pnpm-workspace.yaml': 'allowBuilds:\n  \'@parcel/watcher\': false\n  esbuild: false\n  sharp: true\n  vue-demi: false\n',
    ...files
  })) {
    const target = join(directory, file)
    mkdirSync(dirname(target), { recursive: true })
    writeFileSync(target, content)
  }
  run('pnpm', ['install', '--no-frozen-lockfile', ...(process.env.MOVK_PACK_OFFLINE === '1' ? ['--offline'] : [])], directory)
  return directory
}

try {
  const tarball = process.argv[2]
    ? resolve(process.argv[2])
    : join(root, JSON.parse(run('npm', [
        'pack', '--ignore-scripts', '--pack-destination', root, '--json', '--cache', join(root, 'npm-cache')
      ], process.cwd(), 'pipe'))[0].filename)

  const shared = {
    '@movk/nuxt': 'file:' + tarball,
    '@internationalized/date': versionOf('../node_modules/@internationalized/date/package.json'),
    '@nuxt/ui': versionOf('../node_modules/@nuxt/ui/package.json'),
    'tailwindcss': versionOf('../node_modules/tailwindcss/package.json'),
    'zod': versionOf('../node_modules/zod/package.json'),
    'vue': versionOf('../node_modules/vue/package.json'),
    'typescript': versionOf('../node_modules/typescript/package.json'),
    'vue-tsc': versionOf('../node_modules/vue-tsc/package.json')
  }
  const files = {
    'app.vue': `<script setup lang="ts">
import { CalendarDate } from '@internationalized/date'
import { ref } from 'vue'

const { afz } = useAutoForm()
const schema = afz.object({
  day: afz.calendarDate(),
  username: afz.string({ controlProps: () => ({ size: 'lg' }) }).optional(),
  pinned: afz.boolean({ type: 'toggle', controlProps: { label: 'Pin article', activeColor: 'primary' } }).default(false),
  period: afz.enum(['day', 'week'], { type: 'toggleGroup', controlProps: { attached: true } }).default('week')
})
const state = ref({ day: new CalendarDate(2026, 11, 20) })
const searchSchema = afz.object({ keyword: afz.string().optional() })
</script>
<template>
  <UApp>
    <MAutoForm v-model="state" :schema="schema" />
    <MSearchForm :schema="searchSchema" sync-query />
  </UApp>
</template>
`,
    'main.css': '@import "tailwindcss";\n@import "@movk/nuxt";\n'
  }

  const nuxt = fixture('movk-pack-nuxt', {
    ...shared,
    nuxt: '4.6.4'
  }, {
    'nuxt.config.ts': 'export default defineNuxtConfig({ modules: [\'@movk/nuxt\'], css: [\'~/main.css\'], devtools: { enabled: false }, movk: { zod: { locale: \'zh-CN\' } }, ui: { experimental: { componentDetection: true } } })\n',
    'tsconfig.json': '{ "extends": "./.nuxt/tsconfig.app.json" }\n',
    'server/api/profile.get.ts': 'export default defineEventHandler(() => ({ code: 200, data: { name: \'Packaged API\' } }))\n',
    'app/app.vue': files['app.vue']
      .replace('</script>', 'const { data: profile } = await useApiFetch<{ name: string }>(\'/profile\')\n</script>')
      .replace('<UApp>', '<UApp><p>{{ profile?.name }}</p>'),
    'app/main.css': files['main.css'],
    'app/check.ts': `import type { DataTableServerCsvContext } from '@movk/nuxt'
import { computed, h, ref } from 'vue'

export type Check = DataTableServerCsvContext

export function checkApiEndpoints() {
  const api = useApi()
  api.use('default')
  // @ts-expect-error Nuxt 只允许已声明的端点
  api.use('misspelled')
}

export function checkAutoFormControlProps() {
  const { afz } = useAutoForm()
  afz.string({ controlProps: { size: 'lg' } })
  afz.string({ controlProps: () => ({ size: 'lg' }), controlSlots: { trailing: () => h('span') } })
  afz.string({ type: 'string', controlProps: () => ({ size: 'lg' }) })
  afz.string({ controlProps: ctx => ({ size: ctx.path ? 'lg' : 'sm' }) })
  afz.string({ controlProps: ref({ size: 'lg' as const }) })
  afz.string({ controlProps: computed(() => ({ size: 'lg' as const })) })
  // @ts-expect-error UInput 的 size 只接受预定义尺寸
  afz.string({ controlProps: () => ({ size: 'huge' }) })
}
`
  })
  run('pnpm', ['exec', 'nuxt', 'typecheck'], nuxt)
  run('pnpm', ['exec', 'nuxt', 'generate'], nuxt)
  const html = readFileSync(join(nuxt, '.output/public/index.html'), 'utf8')
  if (!html.includes('Nov 20, 2026')) throw new Error('The packaged calendar control did not render on the server.')
  if (!html.includes('>Pin article</span>') || !html.includes('>week</span>')) {
    throw new Error('The packaged toggle controls did not render on the server.')
  }
  run('pnpm', ['exec', 'nuxt', 'build'], nuxt)
  await verifyNuxtServerSsr(nuxt)

  const vite = fixture('movk-pack-vue', {
    ...shared,
    '@vitejs/plugin-vue': versionOf('../playgrounds/vue/node_modules/@vitejs/plugin-vue/package.json'),
    'vite': versionOf('../playgrounds/vue/node_modules/vite/package.json')
  }, {
    ...files,
    'app.vue': files['app.vue']
      .replace('<UApp>', '<UApp>\n    <MThemePicker />')
      .replace('</script>', `
const api = useApi()
const request = useApiFetch<{ id: number }>('/profile', { immediate: false })
const loadName = (): Promise<string> => api.use('v2')<string>('/name')
void request.data.value?.id
void loadName
const events = useApiStream()
const stream = () => events.stream('/events', { endpoint: 'v2' })
void stream
useUploadWithProgress()
useDownloadWithProgress()
</script>`),
    'vite.config.ts': 'import vue from \'@vitejs/plugin-vue\'\nimport movk from \'@movk/nuxt/vite\'\nimport { defineConfig } from \'vite\'\nexport default defineConfig({ plugins: [vue(), movk({ api: true, ui: { router: false, experimental: { componentDetection: [\'Separator\'] } } })] })\n',
    'index.html': '<div id="app"></div><script type="module" src="/main.ts"></script>\n',
    'tsconfig.json': '{ "compilerOptions": { "module": "esnext", "moduleResolution": "bundler", "target": "esnext", "strict": true, "skipLibCheck": true, "types": ["vite/client", "@movk/nuxt/vue-plugin"] }, "include": ["*.ts", "*.vue"] }\n',
    'main.ts': 'import \'./main.css\'\nimport { createApp } from \'vue\'\nimport plugin from \'@movk/nuxt/vue-plugin\'\nimport App from \'./app.vue\'\ncreateApp(App).use(plugin, { api: { endpoints: { v2: { baseURL: "/api/v2" } } } }).mount(\'#app\')\n'
  })
  run('pnpm', ['exec', 'vite', 'build', '--minify', 'false'], vite)
  run('pnpm', ['exec', 'vue-tsc', '--noEmit'], vite)
  const assetsDir = join(vite, 'dist/assets')
  for (const file of readdirSync(assetsDir).filter(f => f.endsWith('.js'))) {
    const code = readFileSync(join(assetsDir, file), 'utf8')
    const unresolved = code.match(/resolveComponent\(["'`]U[A-Z]\w*["'`]\)/g)
    if (unresolved?.length) {
      throw new Error(`Packaged Vue bundle ${file} contains unresolved UI components: ${[...new Set(unresolved)].join(', ')}`)
    }
  }
  const toggleGroupTheme = readFileSync(join(vite, 'node_modules/.nuxt-ui/ui/toggle-group.ts'), 'utf8')
  const separatorTheme = readFileSync(join(vite, 'node_modules/.nuxt-ui/ui/separator.ts'), 'utf8')
  if (!toggleGroupTheme.includes('inline-flex items-center') || !separatorTheme.includes('flex items-center text-center')) {
    throw new Error('Component detection did not retain the ToggleGroup and Separator themes.')
  }
}
finally {
  rmSync(root, { recursive: true, force: true })
}
