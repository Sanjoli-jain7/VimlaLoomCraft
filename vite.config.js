import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  ssr: { noExternal: ['gsap', 'lenis'] },
  build: { copyPublicDir: !process.argv.includes('--ssr') },
});
