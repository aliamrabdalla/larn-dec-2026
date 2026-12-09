import { defineConfig } from 'vite'

export default defineConfig({
  base: '/larn-dec-2026/',
  esbuild: { jsx: 'automatic' },
  build: { sourcemap: false },
})
