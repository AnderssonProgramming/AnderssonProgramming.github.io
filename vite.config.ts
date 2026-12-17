import { readFileSync } from 'node:fs'
import { defineConfig, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

/**
 * Publishes src/content/profile.json at /profile.json, so my-profile-mvp (same origin)
 * can sync the shared facts: roles, dates, projects and links.
 */
const publishProfile = (): Plugin => ({
  name: 'publish-profile',
  generateBundle() {
    const source = readFileSync(new URL('./src/content/profile.json', import.meta.url), 'utf8')
    JSON.parse(source) // fail the build on invalid JSON rather than publish it
    this.emitFile({ type: 'asset', fileName: 'profile.json', source })
  },
})

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss(), publishProfile()],
  base: '/',
})
