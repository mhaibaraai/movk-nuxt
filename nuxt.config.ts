import { defineNuxtConfig } from 'nuxt/config'

export default defineNuxtConfig({
  typescript: {
    // Each workspace has its own generated imports, aliases and component types.
    appTsConfig: { exclude: ['../docs', '../playgrounds'] }
  }
})
