import { existsSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// El botón de CV se activa solo cuando el PDF existe (reinicia `npm run dev` al agregarlo).
const cvPath = fileURLToPath(new URL('./public/cv-diego-martinez.pdf', import.meta.url))

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: {
    // Debe coincidir con `paths` en jsconfig.json.
    alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) },
  },
  define: {
    __CV_AVAILABLE__: JSON.stringify(existsSync(cvPath)),
  },
})
