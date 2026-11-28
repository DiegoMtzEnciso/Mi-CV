// Utilidades para leer src/data/portfolio.js: ocultan lo que sigue pendiente.

/** true si el dato está completo (no es TODO, null ni vacío). */
export const isFilled = (value) =>
  value !== undefined && value !== null && value !== '' && !(typeof value === 'object' && 'todo' in value)

/** Texto en el idioma activo, o undefined si está pendiente. */
export function localize(value, lang) {
  if (!isFilled(value)) return undefined
  return typeof value === 'object' && !Array.isArray(value) ? value[lang] : value
}

/** 'AAAA-MM' -> 'mar 2024'; 'AAAA' se deja igual. */
export function formatDate(value, lang) {
  if (!isFilled(value)) return undefined
  const [year, month] = String(value).split('-')
  if (!month) return year
  return new Intl.DateTimeFormat(lang, { month: 'short', year: 'numeric', timeZone: 'UTC' }).format(
    new Date(Date.UTC(Number(year), Number(month) - 1, 1)),
  )
}

/** Un proyecto se publica cuando tiene algo que mostrar. */
export const isPublished = (project) => isFilled(project.image) || isFilled(project.url_demo)
