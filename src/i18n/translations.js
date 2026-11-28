// Textos de interfaz y contenido. Ambos idiomas deben tener exactamente las mismas claves.
export const translations = {
  es: {
    meta: {
      title: 'Diego Martinez — Full-Stack Developer enfocado en Frontend',
      description:
        'Portafolio de Diego Martinez: landing pages, PWA, POS y dashboards conectados a sistemas reales. Abierto a empleo, prácticas y proyectos freelance.',
    },
    a11y: {
      skip: 'Saltar al contenido',
      home: 'Diego Martinez, ir al inicio',
      language: 'Idioma',
      newTab: '(abre en una pestaña nueva)',
      dock: 'Navegación rápida',
    },
    theme: { toLight: 'Cambiar a modo claro', toDark: 'Cambiar a modo oscuro' },
    nav: { home: 'Inicio', about: 'Sobre mí', projects: 'Proyectos', stack: 'Stack', contact: 'Contacto' },
    actions: {
      email: 'Enviar correo',
      copy: 'Copiar correo',
      copied: 'Correo copiado',
      copyError: 'No se pudo copiar. Selecciona la dirección manualmente.',
      downloadCv: 'Descargar CV',
      cvSoon: 'CV en PDF próximamente',
      visit: 'Visitar sitio',
    },
    hero: {
      // ‑ = guion de no separación, para que "Full-Stack" no se parta en móvil.
      role: 'Full‑Stack Developer enfocado en Frontend',
      education:
        'Técnico Analista Programador (titulado) · Estudiante de Ingeniería en Tecnologías del Internet',
      value:
        'Construyo soluciones web que van desde landing pages y PWA hasta puntos de venta (POS) y dashboards conectados a sistemas reales.',
      statusLabel: 'Disponible',
      statusTitle: 'Abierto a nuevas oportunidades',
      statusItems: ['Ofertas laborales', 'Prácticas profesionales', 'Proyectos freelance'],
      currentLabel: 'Actualmente',
      currentTitle: 'Cofundador y SDM en Oxis',
      currentText: 'Presencia digital y sistemas a medida para negocios tradicionales.',
    },
    about: {
      eyebrow: 'Sobre mí',
      title: 'Perfil, experiencia y formación',
      profileTitle: 'Perfil',
      profile: [
        'Soy desarrollador enfocado en la web y en aplicaciones móviles. Me interesa que una interfaz sea clara y rápida, y que detrás esté conectada a datos y procesos que funcionen.',
        'Aprendo de forma continua: sumo herramientas cuando un proyecto las necesita y las pongo en práctica construyendo.',
      ],
      experienceLabel: 'Experiencia',
      experienceRole: 'Cofundador y Software Development Manager (SDM)',
      experienceText:
        'Llevo negocios tradicionales al entorno digital, con presencia web y sistemas a medida. Trato directamente con los clientes.',
      educationLabel: 'Formación',
      education: [
        { title: 'Ingeniería en Tecnologías del Internet', detail: 'En curso · 4 semestres para egresar' },
        { title: 'Técnico Analista Programador', detail: 'Titulado' },
      ],
      achievementsLabel: 'Logros y certificaciones',
      achievements: [
        { title: '1er lugar en concurso de programación en C', detail: '2022' },
        { title: 'Certificación en Node-RED', detail: 'En curso' },
      ],
      languagesLabel: 'Idiomas',
      languages: 'Español · Inglés (B2)',
    },
    projects: {
      eyebrow: 'Proyectos',
      title: 'Proyectos destacados',
      roleLabel: 'Rol',
      items: {
        petcare: {
          kind: 'Dashboard interactiva',
          description:
            'Panel para controlar y monitorear un dispensador de comida para perros y consultar su historial de alimentación.',
          role: 'Desarrollador Frontend',
        },
        oxis: {
          kind: 'Emprendimiento y agencia',
          description:
            'Agencia que lleva negocios tradicionales al entorno digital con presencia web y soluciones a medida.',
          role: 'Software Development Manager',
        },
      },
    },
    stack: {
      eyebrow: 'Stack',
      title: 'Stack técnico y habilidades',
      filterLabel: 'Filtrar habilidades por categoría',
      filters: { all: 'Todo', web: 'Web', iot: 'IoT', ai: 'IA', more: 'Más' },
      groups: {
        frontend: 'Frontend',
        backend: 'Backend, Cloud y APIs',
        iot: 'IoT y sistemas embebidos',
        ai: 'Flujo de trabajo con IA',
        design: 'Diseño y contenido',
        soft: 'Habilidades personales',
      },
    },
    contact: {
      eyebrow: 'Contacto',
      title: '¿Tienes una vacante o un proyecto?',
      text: 'Escríbeme. Estoy abierto a ofertas laborales, prácticas profesionales y proyectos freelance.',
    },
    footer: { credits: 'Diseñado y desarrollado por Diego Martinez con React y Vite.', top: 'Volver arriba' },
  },

  en: {
    meta: {
      title: 'Diego Martinez — Frontend-focused Full-Stack Developer',
      description:
        'Portfolio of Diego Martinez: landing pages, PWAs, POS systems and dashboards connected to real systems. Open to jobs, internships and freelance projects.',
    },
    a11y: {
      skip: 'Skip to content',
      home: 'Diego Martinez, go to top',
      language: 'Language',
      newTab: '(opens in a new tab)',
      dock: 'Quick navigation',
    },
    theme: { toLight: 'Switch to light mode', toDark: 'Switch to dark mode' },
    nav: { home: 'Home', about: 'About', projects: 'Projects', stack: 'Stack', contact: 'Contact' },
    actions: {
      email: 'Send email',
      copy: 'Copy email',
      copied: 'Email copied',
      copyError: 'Could not copy. Please select the address manually.',
      downloadCv: 'Download résumé',
      cvSoon: 'PDF résumé coming soon',
      visit: 'Visit website',
    },
    hero: {
      role: 'Frontend-focused Full‑Stack Developer',
      education:
        'Programmer Analyst Technician (degree completed) · Internet Technologies Engineering student',
      value:
        'I build web solutions, from landing pages and PWAs to point-of-sale (POS) systems and dashboards connected to real systems.',
      statusLabel: 'Available',
      statusTitle: 'Open to new opportunities',
      statusItems: ['Job offers', 'Internships', 'Freelance projects'],
      currentLabel: 'Currently',
      currentTitle: 'Co-founder & SDM at Oxis',
      currentText: 'Online presence and custom systems for traditional businesses.',
    },
    about: {
      eyebrow: 'About',
      title: 'Profile, experience and education',
      profileTitle: 'Profile',
      profile: [
        'I am a developer focused on web and mobile apps. I care about interfaces that are clear and fast, and that connect to data and processes that actually work.',
        'I keep learning: I pick up new tools when a project needs them and put them into practice by building.',
      ],
      experienceLabel: 'Experience',
      experienceRole: 'Co-founder & Software Development Manager (SDM)',
      experienceText:
        'I help traditional businesses go digital with an online presence and custom systems. I work directly with clients.',
      educationLabel: 'Education',
      education: [
        { title: 'Internet Technologies Engineering', detail: 'In progress · 4 semesters to graduation' },
        { title: 'Programmer Analyst Technician', detail: 'Degree completed' },
      ],
      achievementsLabel: 'Awards and certifications',
      achievements: [
        { title: '1st place in a C programming contest', detail: '2022' },
        { title: 'Node-RED certification', detail: 'In progress' },
      ],
      languagesLabel: 'Languages',
      languages: 'Spanish · English (B2)',
    },
    projects: {
      eyebrow: 'Projects',
      title: 'Featured projects',
      roleLabel: 'Role',
      items: {
        petcare: {
          kind: 'Interactive dashboard',
          description:
            'A dashboard to control and monitor a dog food dispenser and review its feeding history.',
          role: 'Frontend Developer',
        },
        oxis: {
          kind: 'Startup and agency',
          description:
            'An agency that takes traditional businesses online with a web presence and tailored solutions.',
          role: 'Software Development Manager',
        },
      },
    },
    stack: {
      eyebrow: 'Stack',
      title: 'Tech stack and skills',
      filterLabel: 'Filter skills by category',
      filters: { all: 'All', web: 'Web', iot: 'IoT', ai: 'AI', more: 'More' },
      groups: {
        frontend: 'Frontend',
        backend: 'Backend, Cloud & APIs',
        iot: 'IoT and embedded systems',
        ai: 'AI-assisted workflow',
        design: 'Design and content',
        soft: 'Soft skills',
      },
    },
    contact: {
      eyebrow: 'Contact',
      title: 'Hiring, or have a project in mind?',
      text: 'Get in touch. I am open to job offers, internships and freelance projects.',
    },
    footer: { credits: 'Designed and built by Diego Martinez with React and Vite.', top: 'Back to top' },
  },
}
