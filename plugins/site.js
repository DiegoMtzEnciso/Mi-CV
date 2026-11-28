import { existsSync, readdirSync, readFileSync } from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { loadEnv } from 'vite'

const rootDir = fileURLToPath(new URL('..', import.meta.url))
const publicDir = path.join(rootDir, 'public')

/** URL final sin "/" al final, o null si falta o apunta a un equipo local. */
export function resolveSiteUrl(value) {
  try {
    const url = new URL(value)
    const local = /^(localhost|127\.|0\.0\.0\.0|\[::1\])/.test(url.hostname) || url.hostname.endsWith('.local')
    if (!['http:', 'https:'].includes(url.protocol) || local) return null
    return (url.origin + url.pathname).replace(/\/+$/, '')
  } catch {
    return null
  }
}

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
 * - index.html: con VITE_SITE_URL añade canonical, og:url y la og:image absoluta.
 */
export function sitePlugin() {
  let siteUrl = null
  let isBuild = false

  return {
    name: 'portfolio-site',
    config: (_config, { mode, command }) => {
      isBuild = command === 'build'
      siteUrl = resolveSiteUrl(loadEnv(mode, rootDir, 'VITE_').VITE_SITE_URL)
      return { define: { __PUBLIC_ASSETS__: JSON.stringify(readPublicAssets()) } }
    },
    buildStart() {
      if (isBuild && !siteUrl) {
        this.warn('VITE_SITE_URL no está definida (o es local): se omiten canonical, og:url y og:image.')
      }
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
      // Sin URL final no se publican imágenes relativas ni direcciones locales.
      if (!siteUrl) {
        return html.replace(/\n\s*<meta (?:property|name)="(?:og:image(?::\w+)?|twitter:image)"[^>]*\/>/g, '')
      }
      return {
        html: html.replaceAll('content="/og.png"', `content="${siteUrl}/og.png"`),
        tags: [
          { tag: 'link', attrs: { rel: 'canonical', href: `${siteUrl}/` }, injectTo: 'head' },
          { tag: 'meta', attrs: { property: 'og:url', content: `${siteUrl}/` }, injectTo: 'head' },
        ],
      }
    },
  }
}
