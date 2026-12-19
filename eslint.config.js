import js from '@eslint/js';
import globals from 'globals';
import reactHooks from 'eslint-plugin-react-hooks';
import tseslint from 'typescript-eslint';

export default tseslint.config(
  { ignores: ['tests/carga.k6.js', 'dist', 'node_modules', 'coverage'] },
  {
    extends: [js.configs.recommended, ...tseslint.configs.recommended],
    files: ['**/*.{ts,tsx}'],
    languageOptions: {
      ecmaVersion: 2022,
      globals: globals.browser,
    },
    plugins: {
      'react-hooks': reactHooks,
    },
    rules: {
      ...reactHooks.configs.recommended.rules,
      // innerHTML seguro (piso A88): proibido sem justificativa revisada;
      // texto entra por JSX/textContent, que escapa por padrão.
      'no-restricted-properties': ['error', { property: 'innerHTML', message: 'innerHTML proibido: use JSX/textContent (piso A88).' }],
      'no-restricted-syntax': ['error', { selector: "AssignmentExpression[left.property.name='innerHTML']", message: 'innerHTML proibido: use JSX/textContent (piso A88).' }],
    },
  },
);
