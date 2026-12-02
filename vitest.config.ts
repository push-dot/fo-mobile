import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { defineConfig } from 'vitest/config'

const root = path.dirname(fileURLToPath(import.meta.url))

export default defineConfig({
  resolve: {
    alias: {
      '@dev/install': path.resolve(root, 'src/dev/install.ts'),
      '@assets': path.resolve(root, 'assets'),
      '@modules': path.resolve(root, 'modules'),
      '@scripts': path.resolve(root, 'scripts'),
      '@': path.resolve(root, 'src'),
    },
  },
  test: { include: ['src/**/*.test.ts'], setupFiles: ['./vitest.setup.ts'] },
})
