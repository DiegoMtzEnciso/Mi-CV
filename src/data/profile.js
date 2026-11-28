const email = 'devdiegomtz@gmail.com'

export const profile = {
  name: 'Diego Martínez',
  email,
  mailto: `mailto:${email}`,
  github: 'https://github.com/DiegoMtzEnciso',
  linkedin: 'https://www.linkedin.com/in/diego-martinez-349522443',
  // El archivo temporal solo se ofrece en desarrollo; tu CV real, siempre (ver plugins/site.js).
  cv: {
    href: '/cv-diego-martinez.pdf',
    fileName: 'cv-diego-martinez.pdf',
    available: __PUBLIC_ASSETS__.cv === 'real' || (import.meta.env.DEV && __PUBLIC_ASSETS__.cv === 'placeholder'),
  },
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
