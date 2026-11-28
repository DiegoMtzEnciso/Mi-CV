// Deben coincidir con --bg en tokens.css y con el script de index.html.
export const themeBackground = { dark: '#08080b', light: '#f4f4f7' }

/** Glassy UI usa data-lg-theme; shadcn usa la clase .dark. Se mantienen sincronizados. */
export function syncDocumentTheme(theme) {
  const root = document.documentElement
  root.setAttribute('data-lg-theme', theme)
  root.classList.toggle('dark', theme === 'dark')
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', themeBackground[theme])
}

/** Respaldo para navegadores sin View Transitions API: un velo de vidrio cubre el cambio. */
export async function crossfadeWithVeil(nextTheme, apply) {
  const veil = document.createElement('div')
  veil.className = 'theme-veil'
  veil.setAttribute('aria-hidden', 'true')
  veil.style.setProperty('--veil-color', themeBackground[nextTheme])
  document.body.append(veil)

  const options = { easing: 'cubic-bezier(0.22, 1, 0.36, 1)', fill: 'forwards' }
  try {
    await veil.animate([{ opacity: 0 }, { opacity: 1 }], { ...options, duration: 260 }).finished
    apply()
    await veil.animate([{ opacity: 1 }, { opacity: 0 }], { ...options, duration: 380 }).finished
  } finally {
    veil.remove()
  }
}
