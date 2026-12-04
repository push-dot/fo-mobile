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
  test: {
    projects: [
      { extends: true, test: { name: 'unit', include: ['src/**/*.test.ts'], setupFiles: ['./vitest.setup.ts'] } },
      {
        extends: true,
        define: { __DEV__: false },
        resolve: { alias: [{ find: /^react-native$/, replacement: path.resolve(root, 'vitest.react-native.ts') }] },
        test: {
          name: 'screen',
          include: ['src/**/*.test.tsx'],
          environment: 'jsdom',
          server: { deps: { inline: [/expo/, /react-native/] } }, setupFiles: ['./vitest.setup.ts', './vitest.screen.setup.ts'],
        },
      },
    ],
  },
})
