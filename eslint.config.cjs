const { defineConfig } = require('eslint/config');

const globals = require('globals');
const parser = require('vue-eslint-parser');
const vue = require('eslint-plugin-vue');
const typescriptEslint = require('@typescript-eslint/eslint-plugin');
const prettier = require('eslint-plugin-prettier');
const js = require('@eslint/js');

const { FlatCompat } = require('@eslint/eslintrc');

const compat = new FlatCompat({
  baseDirectory: __dirname,
  recommendedConfig: js.configs.recommended,
  allConfig: js.configs.all,
});

module.exports = defineConfig([
  {
    languageOptions: {
      globals: {
        ...globals.browser,
        ...globals.node,
        defineProps: false,
        defineEmits: false,
        useAttrs: false,
        useSlots: false,
        ErrData: false,
      },

      parser: parser,
      ecmaVersion: 'latest',
      sourceType: 'module',

      parserOptions: {
        parser: '@typescript-eslint/parser',
      },
    },

    extends: compat.extends(
      'eslint:recommended',
      'plugin:@typescript-eslint/recommended',
      'plugin:prettier/recommended',
      'plugin:vue/vue3-essential',
      'prettier',
    ),

    plugins: {
      vue,
      '@typescript-eslint': typescriptEslint,
      prettier,
    },

    rules: {
      'prettier/prettier': 'error',
      'vue/multi-word-component-names': 'off',
      '@typescript-eslint/ban-ts-ignore': 'off',
      '@typescript-eslint/no-empty-interface': 'off',
      '@typescript-eslint/no-inferrable-types': 'off',
      '@typescript-eslint/no-namespace': 'off',
      '@typescript-eslint/no-explicit-any': 'off',
    },
  },
  {
    // Core rule does not treat <script setup> bindings used only in template as reads.
    files: ['**/*.vue'],
    rules: {
      'no-useless-assignment': 'off',
    },
  },
]);
