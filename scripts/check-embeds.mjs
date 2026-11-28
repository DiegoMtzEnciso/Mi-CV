// Comprueba por sus cabeceras qué demos permiten mostrarse en un iframe.
// Uso: npm run check:embeds
import { projects } from '../src/data/portfolio.js'

for (const project of projects) {
  if (typeof project.url_demo !== 'string') continue
  try {
    const response = await fetch(project.url_demo, { redirect: 'follow', signal: AbortSignal.timeout(15000) })
    const xfo = response.headers.get('x-frame-options')
    const ancestors = response.headers.get('content-security-policy')?.match(/frame-ancestors[^;,]*/i)?.[0]
    // frame-ancestors tiene prioridad; solo '*' o 'https:' permiten cualquier origen.
    const allowed = ancestors ? /\s(\*|https:)(\s|$)/.test(ancestors) : !xfo
    const note = [xfo && `X-Frame-Options: ${xfo}`, ancestors].filter(Boolean).join(' | ')
    const mismatch = allowed !== project.embed ? `  <-- cambia embed a ${allowed} en portfolio.js` : ''
    console.log(`${project.id}: HTTP ${response.status} · ${allowed ? 'PERMITE iframe' : 'BLOQUEA iframe'}${note ? ` (${note})` : ''}${mismatch}`)
    if (!allowed && ancestors && !ancestors.includes("'none'")) {
      console.log('   Si tu dominio está en frame-ancestors, sí funcionará: pruébalo en el navegador.')
    }
  } catch (error) {
    console.log(`${project.id}: no se pudo comprobar (${error.message})`)
  }
}
