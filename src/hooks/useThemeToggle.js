import { useEffect, useRef } from 'react'
import { flushSync } from 'react-dom'
import { usePreferences } from '@/components/glassyui/glass-provider'
import { crossfadeWithVeil, syncDocumentTheme } from '@/lib/theme'

/**
 * Cambio de tema con "glass blur crossfade".
 * - Con View Transitions API: la captura anterior se desenfoca mientras aparece la nueva (global.css).
 * - Sin ella: un velo de vidrio cubre la página, el tema cambia debajo y el velo se retira.
 * - Con movimiento reducido: cambio inmediato.
 */
export function useThemeToggle() {
  const { preferences, setPreferences } = usePreferences()
  const { theme, reduceMotion } = preferences
  const running = useRef(false)

  // También cubre la carga inicial y los cambios del tema del sistema.
  useEffect(() => syncDocumentTheme(theme), [theme])

  const toggleTheme = async () => {
    if (running.current) return
    const next = theme === 'dark' ? 'light' : 'dark'
    let applied = false
    const apply = () => {
      if (applied) return
      applied = true
      flushSync(() => setPreferences({ theme: next }))
      syncDocumentTheme(next)
    }

    if (reduceMotion) {
      apply()
      return
    }

    running.current = true
    const root = document.documentElement
    // Sin transiciones sueltas: los colores nuevos quedan finales antes de la captura.
    root.classList.add('theme-switching')
    try {
      if (document.startViewTransition) {
        await document.startViewTransition(apply).finished
      } else {
        await crossfadeWithVeil(next, apply)
      }
    } catch {
      // Si el navegador cancela la animación (p. ej. pestaña oculta), el tema se aplica igual.
      apply()
    } finally {
      root.classList.remove('theme-switching')
      running.current = false
    }
  }

  return { theme, toggleTheme }
}
