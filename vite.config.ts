import { defineConfig } from 'vite'

// Custom domain site: https://nabhaadesignstudio.com/
export default defineConfig({
  base: '/',
  server: {
    port: 5173,
    open: false,
  },
  build: {
    target: 'es2022',
    cssCodeSplit: true,
    sourcemap: false,
  },
  preview: {
    port: 4173,
  },
})
