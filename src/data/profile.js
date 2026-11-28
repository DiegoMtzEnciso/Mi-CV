const email = 'devdiegomtz@gmail.com'

export const profile = {
  name: 'Diego Martinez',
  email,
  mailto: `mailto:${email}`,
  github: 'https://github.com/DiegoMtzEnciso',
  linkedin: 'https://www.linkedin.com/in/diego-martinez-349522443',
  company: { name: 'Oxis', url: 'https://oxis.mx/' },
  cv: {
    href: '/cv-diego-martinez.pdf',
    fileName: 'cv-diego-martinez.pdf',
    // Lo calcula vite.config.js según exista el PDF en /public.
    available: __CV_AVAILABLE__,
  },
}

// Secciones enlazadas desde el Dock (las etiquetas están en translations.js, en nav.<id>).
export const dockSections = [
  { id: 'home', icon: 'home' },
  { id: 'about', icon: 'user' },
  { id: 'projects', icon: 'grid' },
  { id: 'stack', icon: 'layers' },
  { id: 'contact', icon: 'mail' },
]
