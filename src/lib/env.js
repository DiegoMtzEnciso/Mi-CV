/** Devuelve la URL solo si es https válida; si no, null. */
function httpsUrl(value) {
  try {
    const url = new URL(value)
    return url.protocol === 'https:' ? url.href : null
  } catch {
    return null
  }
}

/** Enlace para agendar una reunión (Calendly u otro). Sin variable, no se muestra. */
export const calendlyUrl = httpsUrl(import.meta.env.VITE_CALENDLY_URL)
