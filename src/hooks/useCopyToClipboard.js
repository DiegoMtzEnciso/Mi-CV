import { useEffect, useRef, useState } from 'react'

/** status: 'idle' | 'copied' | 'error' */
export function useCopyToClipboard(resetAfter = 2500) {
  const [status, setStatus] = useState('idle')
  const timer = useRef(null)

  useEffect(() => () => clearTimeout(timer.current), [])

  const copy = async (text) => {
    clearTimeout(timer.current)
    try {
      await navigator.clipboard.writeText(text)
      setStatus('copied')
    } catch {
      setStatus('error')
    }
    timer.current = setTimeout(() => setStatus('idle'), resetAfter)
  }

  return { status, copy }
}
