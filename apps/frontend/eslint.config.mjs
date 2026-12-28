import { fileURLToPath } from 'node:url'

import nextVitals from 'eslint-config-next/core-web-vitals'
import nextTypescript from 'eslint-config-next/typescript'
import prettier from 'eslint-config-prettier/flat'

import { createImportsConfig } from '../../eslint.imports.mjs'

const eslintConfig = [
  {
    ignores: ['.next/**', 'out/**', 'dist/**', 'next-env.d.ts'],
  },

  ...nextVitals,
  ...nextTypescript,

  {
    ...createImportsConfig(fileURLToPath(new URL('./tsconfig.json', import.meta.url))),

    files: ['**/*.{ts,tsx}'],

    rules: {
      ...createImportsConfig(fileURLToPath(new URL('./tsconfig.json', import.meta.url))).rules,

      '@typescript-eslint/no-explicit-any': 'error',
    },
  },

  prettier,
]

export default eslintConfig
