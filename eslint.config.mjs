// @ts-check
import withNuxt from './.nuxt/eslint.config.mjs'
import eslintConfigPrettier from 'eslint-config-prettier/flat'

// Formatting is oxfmt's (`pnpm format:check`); eslint-config-prettier only
// turns off the rules that would fight it.
export default withNuxt([eslintConfigPrettier])
