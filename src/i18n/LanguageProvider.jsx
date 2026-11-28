import { useEffect, useMemo, useState } from 'react'
import { LanguageContext } from './LanguageContext.js'
import { translations } from './translations.js'

const STORAGE_KEY = 'portfolio-lang'

// Prioridad: ?lang=en (enlaces para compartir) > preferencia guardada > idioma del navegador.
function getInitialLanguage() {
  const fromUrl = new URLSearchParams(window.location.search).get('lang')
  if (Object.hasOwn(translations, fromUrl)) return fromUrl

  try {
    const stored = window.localStorage.getItem(STORAGE_KEY)
    if (Object.hasOwn(translations, stored)) return stored
  } catch {
    // localStorage puede estar bloqueado; se usa el idioma del navegador.
  }

  return navigator.language?.toLowerCase().startsWith('es') ? 'es' : 'en'
}

export function LanguageProvider({ children }) {
  const [lang, setLang] = useState(getInitialLanguage)
  const t = translations[lang]

  useEffect(() => {
    document.documentElement.lang = lang
    document.title = t.meta.title
    document.querySelector('meta[name="description"]')?.setAttribute('content', t.meta.description)
  }, [lang, t])

  const value = useMemo(() => {
    // Solo se guarda cuando la persona elige; no al detectar el idioma.
    const changeLanguage = (next) => {
      setLang(next)
      try {
        window.localStorage.setItem(STORAGE_KEY, next)
      } catch {
        // Sin persistencia: el cambio sigue aplicando en esta visita.
      }
      const url = new URL(window.location.href)
      if (url.searchParams.has('lang')) {
        url.searchParams.set('lang', next)
        window.history.replaceState(null, '', url)
      }
    }
    return { lang, t, changeLanguage }
  }, [lang, t])

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>
}
