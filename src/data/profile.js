const email = 'devdiegomtz@gmail.com'

export const profile = {
  name: 'Diego Martínez',
  email,
  mailto: `mailto:${email}`,
  github: 'https://github.com/DiegoMtzEnciso',
  linkedin: 'https://www.linkedin.com/in/diego-martinez-349522443',
  // Solo se muestra si existe public/cv.pdf (lo detecta plugins/site.js).
  cv: { href: '/cv.pdf', fileName: 'CV-Diego-Martinez.pdf', available: __PUBLIC_ASSETS__.cv },
  avatar: __PUBLIC_ASSETS__.avatar ? '/avatar.jpg' : null,
}

// Secciones enlazadas desde el Dock (las etiquetas están en translations.js, en nav.<id>).
export const dockSections = [
  { id: 'home', icon: 'home' },
  { id: 'about', icon: 'user' },
  { id: 'projects', icon: 'grid' },
  { id: 'stack', icon: 'layers' },
  { id: 'contact', icon: 'mail' },
]
