import { readFileSync } from 'node:fs'
import { zipSync } from 'fflate'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Keep the public source download independent of Git hosting. Never zip the working directory.
const files = [
  'index.html',
  'package.json',
  'package-lock.json',
  'tsconfig.json',
  'vite.config.ts',
  '.gitignore',
  'public/orbit.svg',
  'public/saturn.webp',
  'scripts/illustrate.mjs',
  'src/main.tsx',
  'src/Combined.tsx',
  'src/Reading.tsx',
  'src/reading.css',
  'src/preferences.ts',
  'src/profiles.ts',
  'tests/reading.test.mjs',
  'src/combined.css',
  'src/insight.ts',
  'src/lenses.ts',
  'tests/insight.test.mjs',
  'src/questions.ts',
  'src/style.css',
  'src/Art.tsx',
  'src/library.ts',
  'src/poster.ts',
  'tests/browser.mjs',
  'tests/logic.test.mjs',
  'README.md',
  'LICENSE',
  'docs/questions.md',
  '.github/workflows/pages.yml',
]
function archive() {
  return zipSync(Object.fromEntries(files.map((file) => ['orbit-mbti/' + file, readFileSync(file)])), {
    level: 6,
  })
}
export default defineConfig({
  base: './',
  plugins: [
    react(),
    {
      name: 'orbit-source',
      configureServer(server) {
        server.middlewares.use('/orbit-source.zip', (_req, res) => {
          res.setHeader('Content-Type', 'application/zip')
          res.setHeader('Content-Disposition', 'attachment; filename="orbit-source.zip"')
          res.end(archive())
        })
      },
      generateBundle() {
        this.emitFile({ type: 'asset', fileName: 'orbit-source.zip', source: archive() })
      },
    },
  ],
})
