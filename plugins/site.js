import { existsSync, readdirSync } from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { siteUrl } from '../src/data/portfolio.js'

const publicDir = fileURLToPath(new URL('../public', import.meta.url))

// Archivos opcionales: la interfaz solo los usa si existen.
const optionalFiles = ['cv.pdf', 'avatar.jpg']

function readPublicAssets() {
  const projectsDir = path.join(publicDir, 'projects')
  return {
    cv: existsSync(path.join(publicDir, 'cv.pdf')),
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
    configureServer(server) {
      const onChange = (file) => {
        const relative = path.relative(publicDir, file).replaceAll('\\', '/')
        if (optionalFiles.includes(relative) || relative.startsWith('projects/')) server.restart()
      }
      server.watcher.add(publicDir)
      server.watcher.on('add', onChange)
      server.watcher.on('unlink', onChange)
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
