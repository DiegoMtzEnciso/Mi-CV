import { useCallback } from 'react'

const STAGGER_MS = 80
const MAX_STEPS = 6

let observer

// Un solo observador: los elementos que entran juntos se escalonan en orden de lectura.
function getObserver() {
  observer ??= new IntersectionObserver(
    (entries) => {
      entries
        .filter((entry) => entry.isIntersecting)
        .sort(
          (a, b) =>
            a.boundingClientRect.top - b.boundingClientRect.top ||
            a.boundingClientRect.left - b.boundingClientRect.left,
        )
        .forEach((entry, index) => {
          entry.target.style.setProperty('--reveal-delay', `${Math.min(index, MAX_STEPS) * STAGGER_MS}ms`)
          entry.target.dataset.revealed = 'true'
          observer.unobserve(entry.target)
        })
    },
    { rootMargin: '0px 0px -6% 0px' },
  )
  return observer
}

/** Devuelve un ref para elementos con data-reveal (la animación está en global.css). */
export function useReveal() {
  return useCallback((node) => {
    if (!node) return undefined
    if (!('IntersectionObserver' in window)) {
      node.dataset.revealed = 'true'
      return undefined
    }
    getObserver().observe(node)
    return () => observer.unobserve(node)
  }, [])
}
