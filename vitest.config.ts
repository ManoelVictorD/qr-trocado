import react from '@vitejs/plugin-react';
import { defineConfig } from 'vitest/config';

export default defineConfig({
  plugins: [react()],
  test: {
    environment: 'jsdom',
    globals: true,
    setupFiles: ['./vitest.setup.ts'],
    testTimeout: 30000,
    hookTimeout: 30000,
    coverage: {
      provider: 'v8',
      reporter: ['text', 'json-summary'],
      include: ['src/lib/**/*.ts', 'src/App.tsx', 'src/main.tsx'],
      // Ratchet medido no nascimento (18/12/2026): UI inteira na
      // medição (App.tsx + main.tsx + src/lib). Medido: 98,76 stmts /
      // 96,15 branches / 98,46 funções / 99,52 linhas; piso travado
      // logo abaixo do medido — só sobe.
      thresholds: { lines: 98, functions: 95, branches: 95, statements: 98 }, // ratchet medido 19/12: 98,63/95,77/95,36 (meta 99/98/96)
    },
  },
});
