import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Standalone config: this folder builds and runs on its own and is not part of the production site.
export default defineConfig({
  plugins: [react()],
  base: './',
  // kvcl is linked from outside the repo and has its own node_modules: force one React instance.
  resolve: { dedupe: ['react', 'react-dom'] },
  server: { port: 5180 }
})
