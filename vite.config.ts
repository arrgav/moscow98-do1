import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// На GitHub Pages сайт публикуется по пути /moscow98-do1/.
// При локальной разработке base игнорируется (Vite dev использует '/').
export default defineConfig({
  plugins: [react()],
  base: process.env.GITHUB_ACTIONS ? '/moscow98-do1/' : '/',
});
