import { existsSync, readdirSync, readFileSync } from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { siteUrl } from '../src/data/portfolio.js'

const publicDir = fileURLToPath(new URL('../public', import.meta.url))

// Archivos opcionales: la interfaz solo los usa si existen.
const CV_FILE = 'cv-diego-martinez.pdf'
const optionalFiles = [CV_FILE, 'avatar.jpg']

/** null = no existe · 'placeholder' = archivo temporal · 'real' = tu CV. */
function cvStatus() {
  const file = path.join(publicDir, CV_FILE)
  if (!existsSync(file)) return null
  return readFileSync(file).includes('PORTFOLIO-CV-PLACEHOLDER') ? 'placeholder' : 'real'
}

function readPublicAssets() {
  const projectsDir = path.join(publicDir, 'projects')
  return {
    cv: cvStatus(),
    avatar: existsSync(path.join(publicDir, 'avatar.jpg')),
    projects: existsSync(projectsDir) ? readdirSync(projectsDir).map((name) => `/projects/${name}`) : [],
  }
}

/**
 * - __PUBLIC_ASSETS__: qué archivos opcionales hay en public/.
 * - index.html: añade canonical, og:url e imágenes absolutas cuando `siteUrl` está completo.
 */
export function sitePlugin() {
  return {
    name: 'portfolio-site',
    config: () => ({ define: { __PUBLIC_ASSETS__: JSON.stringify(readPublicAssets()) } }),
    buildStart() {
      if (cvStatus() === 'placeholder') {
        this.warn(`public/${CV_FILE} es el archivo temporal: en producción no se muestra el botón de CV.`)
      }
    },
    configureServer(server) {
      const onChange = (file) => {
        const relative = path.relative(publicDir, file).replaceAll('\\', '/')
        if (optionalFiles.includes(relative) || relative.startsWith('projects/')) server.restart()
      }
      server.watcher.add(publicDir)
      server.watcher.on('add', onChange)
      server.watcher.on('unlink', onChange)
      server.watcher.on('change', onChange)
    },
    transformIndexHtml(html) {
      if (typeof siteUrl !== 'string') return html
      const base = siteUrl.replace(/\/$/, '')
      return {
        html: html.replaceAll('content="/og.png"', `content="${base}/og.png"`),
        tags: [
          { tag: 'link', attrs: { rel: 'canonical', href: `${base}/` }, injectTo: 'head' },
          { tag: 'meta', attrs: { property: 'og:url', content: `${base}/` }, injectTo: 'head' },
        ],
      }
    },
  }
}
