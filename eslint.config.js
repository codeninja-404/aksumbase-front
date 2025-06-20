import js from "@eslint/js";
import globals from "globals";
import pluginReact from "eslint-plugin-react";
import pluginUnusedImports from "eslint-plugin-unused-imports";
import pluginTs from "@typescript-eslint/eslint-plugin";
import parserTs from "@typescript-eslint/parser";
import { defineConfig } from "eslint/config";

export default defineConfig([
  {
    files: ["**/*.{js,mjs,cjs,jsx,ts,tsx}"],
    languageOptions: {
      parser: parserTs,
      parserOptions: {
        ecmaVersion: "latest",
        sourceType: "module",
        ecmaFeatures: { jsx: true },
      },
      globals: globals.browser,
    },
    plugins: {
      react: pluginReact,
      "unused-imports": pluginUnusedImports,
      "@typescript-eslint": pluginTs,
    },
    rules: {
      // 🔥 Auto-remove unused imports
      "unused-imports/no-unused-imports": "error",
      // Warn on unused vars unless prefixed with _
      "unused-imports/no-unused-vars": [
        "warn",
        {
          vars: "all",
          varsIgnorePattern: "^_",
          args: "after-used",
          argsIgnorePattern: "^_",
        },
      ],
      // Turn off regular no-unused-vars to avoid conflict
      "no-unused-vars": "off",
      "@typescript-eslint/no-unused-vars": "off",

      // Other good rules
      "react/react-in-jsx-scope": "off", // not needed in Next.js
    },
  },
  pluginReact.configs.flat.recommended,
]);
