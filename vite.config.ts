import { defineConfig, loadEnv, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// robots.txt names this build's own domain (keenplaza.in or keenplaza.com); scripts/prerender.mjs writes
// sitemap.xml from the routes.
function seoFiles(site: string): Plugin {
  return {
    name: 'seo-files',
    apply: 'build',
    generateBundle() {
      this.emitFile({ type: 'asset', fileName: 'robots.txt', source: `User-agent: *\nAllow: /\nSitemap: ${site}/sitemap.xml\n` })
    }
  }
}

export default defineConfig(({ mode }) => ({
  plugins: [react(), tailwindcss(), seoFiles(loadEnv(mode, process.cwd(), 'VITE_').VITE_SITE_URL || 'https://keenplaza.in')],
  // kvcl is linked from ../../kvcl, which has its own node_modules: force one React instance.
  resolve: { dedupe: ['react', 'react-dom'] },
  server: { port: 5175 }
}))
