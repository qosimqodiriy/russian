import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import tailwindcss from '@tailwindcss/vite'
import { readFileSync, writeFileSync } from 'node:fs'
import { resolve } from 'node:path'

// Build paytida sw.js ga build versiyasi va barcha JS/CSS fayllar ro'yxatini yozadi,
// shunda ilova birinchi ochilishdanoq to'liq offline ishlaydi va yangilanish keshni almashtiradi.
function swPrecache() {
  let outDir = 'dist'
  let root = process.cwd()
  let files = []
  return {
    name: 'sw-precache',
    apply: 'build',
    configResolved(config) {
      root = config.root
      outDir = resolve(config.root, config.build.outDir)
    },
    generateBundle(_, bundle) {
      files = Object.keys(bundle).filter((f) => !f.endsWith('.map')).map((f) => '/' + f)
    },
    closeBundle() {
      const src = readFileSync(resolve(root, 'public/sw.js'), 'utf8')
      const version = Date.now().toString(36)
      const out = src
        .replace("'__BUILD_VERSION__'", JSON.stringify(version))
        .replace('[/*__PRECACHE__*/]', JSON.stringify(files))
      writeFileSync(resolve(outDir, 'sw.js'), out)
    },
  }
}

export default defineConfig({
  plugins: [vue(), tailwindcss(), swPrecache()],
  server: {
    host: true,
    port: 5173,
  },
})
