import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react-swc';
import { fileURLToPath } from 'node:url';
import { resolve } from 'node:path';

const srcDir = fileURLToPath(new URL('./src', import.meta.url));

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      '@app': resolve(srcDir, 'app'),
      '@features': resolve(srcDir, 'features'),
      '@lib': resolve(srcDir, 'lib'),
      '@components': resolve(srcDir, 'components')
    }
  },
  server: {
    port: 5173
  },
  test: {
    // Vitest not used; Jest is configured separately.
  }
});


