import { useCallback, useEffect, useState } from 'react'

export const EMBED_TIMEOUT_MS = 10000

/**
 * Estado de la demo en iframe.
 * 'loading' | 'ready' | 'blocked' | 'timeout' | 'unreachable' | 'manual'
 *
 * Un sitio que bloquea iframes (X-Frame-Options / CSP) TAMBIÉN dispara `load`, y el origen
 * cruzado impide mirar dentro. Por eso el bloqueo se declara en los datos (`embed: false`,
 * verificado con `npm run check:embeds`); aquí además se cubren caídas de red y demoras, y el
 * modal ofrece siempre pasar a la captura.
 */
export function useEmbed(url, allowed) {
  const [attempt, setAttempt] = useState(0)
  const [status, setStatus] = useState(allowed ? 'loading' : 'blocked')

  useEffect(() => {
    if (!allowed) return undefined
    const controller = new AbortController()
    const timer = setTimeout(
      () => setStatus((current) => (current === 'loading' ? 'timeout' : current)),
      EMBED_TIMEOUT_MS,
    )
    // Petición opaca: solo sirve para saber si el servidor responde (DNS, caída, sin red).
    fetch(url, { mode: 'no-cors', cache: 'no-store', signal: controller.signal }).catch((error) => {
      if (error.name !== 'AbortError') setStatus('unreachable')
    })
    return () => {
      clearTimeout(timer)
      controller.abort()
    }
  }, [url, allowed, attempt])

  const onLoad = useCallback(() => setStatus((current) => (current === 'loading' ? 'ready' : current)), [])
  const showCapture = useCallback(() => setStatus('manual'), [])
  const retry = useCallback(() => {
    setStatus('loading')
    setAttempt((value) => value + 1)
  }, [])

  return { status, attempt, onLoad, showCapture, retry }
}
