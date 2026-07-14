import { defineConfig } from 'vite';
import vue from '@vitejs/plugin-vue';
import { fileURLToPath, URL } from 'node:url';

export default defineConfig({
  // ADD THIS LINE (Replace 'romantic-date-invite' with whatever you name your GitHub repository in Step 3)
  base: '/romantic-date-invite/', 
  plugins: [vue()],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url))
    }
  }
});