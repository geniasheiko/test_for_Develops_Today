## Components Overview

### Input Component

**Variants:** `Text`, `Password (with toggle)`, `Number`, `Clearable versions`

**Storybook Preview:**
| Example | Screenshot |
|----------|-------------|
| Text Input (clearable) | ![Text Input Clearable](./src/components/Input/screenshots/Text_clearable.png)|
| Password Input (with toggle) | ![Password Input With Toggle](./src/components/Input/screenshots/Password_with_toggle.png)|
|Number Input | ![ Number Input ] (./src/components/Input/screenshots/Number.png)|

### Toast Component

**Variants:** `info`, `success`, `error`, `warning`

**Features:** Auto-dismiss, transition, optional close button

| Variant  | Screenshot                                                               |
| -------- | ------------------------------------------------------------------------ |
| Success  | ![Success Toast](./src/components/Toast/screenshots/Success_toast.png)   |
| Error    | ![Error Toast](./src/components/Toast/screenshots/Error_toast.png)       |
| Info     | ![Info Toast](./src/components/Toast/screenshots/Info_toast.png)         |
| Warning  | ![Warning Toast](./src/components/Toast/screenshots/Warning_toast.png)   |
| Closable | ![Closable Toast](./src/components/Toast/screenshots/Closable_toast.png) |

### Sidebar Component

**Variants:** 1-level, 2-level nested
**Features:** Slides in from right, closes on backdrop click, expandable submenus
| Variant | Screenshot |
| ------------ | ------------------------------------------------------------------------ |
| One-level | ![One-level Sidebar](./src/components/SidebarMenu/screenshots/One-level.png) |
| Two-level | ![Two-level Sidebar](./src/components/SidebarMenu/screenshots/One-level.png) |
| Click-to-Open/Close | ![Click-to-Open/Close Sidebar](./src/components/SidebarMenu/screenshots/Click_to_Open.png) |

**Storybook UI:**
![Storybook UI](./src/assets/storybook/StoryBook.png) |

# React + TypeScript + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) (or [oxc](https://oxc.rs) when used in [rolldown-vite](https://vite.dev/guide/rolldown)) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend updating the configuration to enable type-aware lint rules:

```js
export default defineConfig([
  globalIgnores(["dist"]),
  {
    files: ["**/*.{ts,tsx}"],
    extends: [
      // Other configs...

      // Remove tseslint.configs.recommended and replace with this
      tseslint.configs.recommendedTypeChecked,
      // Alternatively, use this for stricter rules
      tseslint.configs.strictTypeChecked,
      // Optionally, add this for stylistic rules
      tseslint.configs.stylisticTypeChecked,

      // Other configs...
    ],
    languageOptions: {
      parserOptions: {
        project: ["./tsconfig.node.json", "./tsconfig.app.json"],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
]);
```

You can also install [eslint-plugin-react-x](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-x) and [eslint-plugin-react-dom](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-dom) for React-specific lint rules:

```js
// eslint.config.js
import reactX from "eslint-plugin-react-x";
import reactDom from "eslint-plugin-react-dom";

export default defineConfig([
  globalIgnores(["dist"]),
  {
    files: ["**/*.{ts,tsx}"],
    extends: [
      // Other configs...
      // Enable lint rules for React
      reactX.configs["recommended-typescript"],
      // Enable lint rules for React DOM
      reactDom.configs.recommended,
    ],
    languageOptions: {
      parserOptions: {
        project: ["./tsconfig.node.json", "./tsconfig.app.json"],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
]);
```
