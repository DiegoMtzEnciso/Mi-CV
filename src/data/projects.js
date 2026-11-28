/*
 * Para añadir un proyecto:
 *  1. Agrega un objeto a este arreglo con un `id` único.
 *  2. Agrega projects.items.<id> = { kind, description, role } en ES y EN
 *     dentro de src/i18n/translations.js.
 * La cuadrícula se acomoda sola (si el total es impar, la última tarjeta ocupa todo el ancho).
 */
export const projects = [
  {
    id: 'petcare',
    name: 'PetCare',
    url: 'https://petcare.stardest.com',
    tech: ['React'],
    accent: 'cyan', // 'cyan' | 'violet'
  },
  {
    id: 'oxis',
    name: 'Oxis',
    url: 'https://oxis.mx/',
    tech: ['React'],
    accent: 'violet',
  },
]
