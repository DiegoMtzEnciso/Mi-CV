import { fileURLToPath } from 'node:url'
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import { sitePlugin } from './plugins/site.js'

// https://vite.dev/config/
export default defineConfig({
  // sitePlugin detecta public/cv.pdf, public/avatar.jpg y las capturas de public/projects/.
  plugins: [react(), tailwindcss(), sitePlugin()],
  resolve: {
    // Debe coincidir con `paths` en jsconfig.json.
    alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) },
  },
})
