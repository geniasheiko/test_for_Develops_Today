// For more info, see https://github.com/storybookjs/eslint-plugin-storybook#configuration-flat-config-format
import storybook from 'eslint-plugin-storybook';

import js from '@eslint/js';
import globals from 'globals';
import reactHooks from 'eslint-plugin-react-hooks';
import reactRefresh from 'eslint-plugin-react-refresh';
import tseslint from 'typescript-eslint';
import { defineConfig, globalIgnores } from 'eslint/config';

// 💡 1. Импортируем плагины Prettier для Flat Config
import pluginPrettier from 'eslint-plugin-prettier';
import configPrettier from 'eslint-config-prettier';

export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      js.configs.recommended,
      tseslint.configs.recommended,
      reactHooks.configs['recommended-latest'],
      reactRefresh.configs.vite,
    ],
    languageOptions: {
      ecmaVersion: 2020,
      globals: globals.browser,
    },
    // 💡 2. Добавляем конфигурацию Prettier.
    // Сначала добавляем плагин (который будет сообщать об ошибках форматирования).
    plugins: {
      prettier: pluginPrettier,
    },
    rules: {
      // 💡 3. Запускаем Prettier как правило. Это правило использует настройки из .prettierrc
      'prettier/prettier': 'error',
    },
  },

  // 💡 4. Важно: config-prettier должен идти последним,
  // чтобы отключить все конфликтующие правила, установленные выше.
  configPrettier,
]);
