// Captura la parte superior del sitio de KIKO'S en public/projects/kikos.webp.
// Uso: npm run capture:kikos   (requiere Chrome instalado; no forma parte del sitio)
import { writeFile } from 'node:fs/promises'
import { chromium } from 'playwright-core'
import { projects } from '../src/data/portfolio.js'

const url = projects.find(({ id }) => id === 'kikos').url_demo
if (typeof url !== 'string') throw new Error("KIKOS_URL está pendiente en src/data/portfolio.js")

const browser = await chromium.launch({ channel: 'chrome' })
try {
  const page = await browser.newPage({ viewport: { width: 1280, height: 720 } })
  const response = await page.goto(url, { waitUntil: 'networkidle', timeout: 45000 })
  // Si falla no se escribe nada: la tarjeta sigue con su marcador temporal.
  if (!response?.ok()) throw new Error(`${url} respondió ${response?.status() ?? 'sin respuesta'}`)
  await page.evaluate(() => document.fonts.ready)
  await page.waitForTimeout(3000) // animaciones de entrada
  // Playwright no exporta WebP; Chrome sí, a través de su protocolo.
  const cdp = await page.context().newCDPSession(page)
  const { data } = await cdp.send('Page.captureScreenshot', { format: 'webp', quality: 85 })
  await writeFile(new URL('../public/projects/kikos.webp', import.meta.url), Buffer.from(data, 'base64'))
  console.log(`Captura guardada (${Math.round((data.length * 0.75) / 1024)} KB): ${await page.title()}`)
} finally {
  await browser.close()
}
