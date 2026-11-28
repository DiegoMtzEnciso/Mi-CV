import { useEffect, useState } from 'react'

const TOP_ZONE = 24
const BOTTOM_ZONE = 24
const THRESHOLD = 8

/** true mientras se baja por la página; false al subir, arriba del todo o al llegar al final. */
export function useHideOnScroll() {
  const [hidden, setHidden] = useState(false)

  useEffect(() => {
    let last = window.scrollY
    let frame = 0
    const update = () => {
      frame = 0
      const y = window.scrollY
      const atBottom = window.innerHeight + y >= document.documentElement.scrollHeight - BOTTOM_ZONE
      if (y <= TOP_ZONE || atBottom) setHidden(false)
      else if (Math.abs(y - last) >= THRESHOLD) setHidden(y > last)
      else return
      last = y
    }
    const schedule = () => {
      frame ||= requestAnimationFrame(update)
    }
    window.addEventListener('scroll', schedule, { passive: true })
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', schedule)
    }
  }, [])

  return hidden
}
