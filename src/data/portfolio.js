/*
 * CONTENIDO DEL PORTAFOLIO
 *
 * Aquí está todo lo que falta por completar. Busca "TODO(" para ver la lista.
 * - Un campo con TODO(...) NO se muestra en la página.
 * - Para completarlo, reemplaza TODO(...) por el dato real.
 * - Textos que cambian con el idioma: { es: '...', en: '...' }.
 * - Fechas: 'AAAA-MM' (ej. '2024-03') o solo 'AAAA'.
 *
 * No importes aquí componentes ni nada del navegador: vite.config.js y
 * scripts/check-embeds.mjs también leen este archivo.
 */
export const TODO = (hint) => Object.freeze({ todo: hint })

/** Dirección pública del portafolio. Completa las etiquetas canonical y Open Graph. */
export const siteUrl = TODO('URL pública del portafolio, sin "/" final. Ej.: https://tu-subdominio.stardest.com')

// ---------------------------------------------------------------------------
// Experiencia (Oxis se presenta aquí como empresa; sus trabajos van en `projects`)
// ---------------------------------------------------------------------------
export const experience = {
  company: 'Oxis',
  url: 'https://oxis.mx/',
  role: {
    es: 'Cofundador y Software Development Manager (SDM)',
    en: 'Co-founder & Software Development Manager (SDM)',
  },
  summary: {
    es: 'Agencia que cofundé para llevar negocios tradicionales al entorno digital, con presencia web y sistemas a medida. Trato directamente con los clientes.',
    en: 'An agency I co-founded to take traditional businesses online, with a web presence and custom systems. I work directly with clients.',
  },
  startDate: TODO("Fecha de inicio en Oxis ('AAAA-MM')"),
  achievements: [
    TODO('Logro 1, sitios o sistemas entregados: { es, en }'),
    TODO('Logro 2, clientes atendidos: { es, en }'),
    TODO('Logro 3, un resultado concreto y verificable: { es, en }'),
  ],
}

// ---------------------------------------------------------------------------
// Formación y logros
// ---------------------------------------------------------------------------
export const education = [
  {
    id: 'engineering',
    title: { es: 'Ingeniería en Tecnologías del Internet', en: 'Internet Technologies Engineering' },
    status: { es: 'En curso', en: 'In progress' },
    institution: TODO('Universidad donde cursas la ingeniería'),
    startDate: TODO("Inicio de la ingeniería ('AAAA-MM')"),
    endDate: TODO("Fecha ESTIMADA de egreso ('AAAA-MM')"),
    endIsEstimate: true,
  },
  {
    id: 'technician',
    title: { es: 'Técnico Analista Programador', en: 'Programmer Analyst Technician' },
    status: { es: 'Titulado', en: 'Degree completed' },
    institution: TODO('Institución del Técnico Analista Programador'),
    startDate: TODO("Inicio del técnico ('AAAA-MM')"),
    endDate: TODO("Fin o titulación del técnico ('AAAA-MM')"),
  },
]

export const awards = [
  {
    title: { es: '1er lugar en concurso de programación en C', en: '1st place in a C programming contest' },
    detail: '2022',
  },
  // Descomenta cuando la certificación esté terminada y pon el año en `detail`.
  // {
  //   title: { es: 'Certificación en Node-RED', en: 'Node-RED certification' },
  //   detail: 'AAAA',
  // },
]

// ---------------------------------------------------------------------------
// Stack: máximo 15 tecnologías visibles.
// TODO(confirmar): esta selección es una propuesta; deja solo lo que domines.
// Fuera de la lista por ahora: Next.js, Flutter / Dart, Bootstrap, SQL Server / LocalDB,
// Vercel, GitHub, Google Calendar API, APIs de Gemini, Cloudflare Turnstile, ATmega328P,
// PlatformIO, Wokwi, sensores, relés, motores y Node-RED.
// ---------------------------------------------------------------------------
export const stackGroups = [
  { id: 'frontend', span: 4, items: ['React', 'JavaScript (ES6+)', 'Vite', 'Tailwind CSS', 'HTML5', 'CSS3'] },
  { id: 'backend', span: 4, items: ['Node.js', 'Express', 'Supabase', 'PostgreSQL', 'MySQL'] },
  { id: 'iot', span: 4, items: ['ESP32', 'Arduino', 'C (AVR)', 'MQTT'] },
]

export const aiTools = ['Claude Code', 'Gemini', 'GitHub Copilot', 'Codex', 'OpenCode']

// ---------------------------------------------------------------------------
// Proyectos
//
// Un proyecto se publica cuando tiene `image` o `url_demo`. Mientras no tenga ninguno,
// solo se ve en `npm run dev`, marcado como borrador.
//
//  image     Captura 1280×800 en WebP dentro de public/projects/. Ej.: '/projects/pos.webp'
//  url_demo  Sin URL no aparece el botón "Ver demo en vivo".
//  url_repo  Usa null si el repositorio es privado.
//  embed     false si el sitio prohíbe mostrarse en un iframe (compruébalo con
//            `npm run check:embeds`). El modal enseña entonces la captura.
// ---------------------------------------------------------------------------
export const projects = [
  {
    id: 'petcare',
    title: 'PetCare',
    category: { es: 'Dashboard conectado', en: 'Connected dashboard' },
    description: {
      es: 'Dashboard para controlar y monitorear un dispensador de comida para perros y consultar su historial de alimentación.',
      en: 'A dashboard to control and monitor a dog food dispenser and review its feeding history.',
    },
    problem: TODO('PetCare · qué problema resolvía: { es, en }'),
    solution: TODO('PetCare · qué construiste: { es, en }'),
    result: TODO('PetCare · resultado real (sin cifras inventadas): { es, en }'),
    role: { es: 'Desarrollador Frontend', en: 'Frontend Developer' },
    tech: ['React'],
    url_demo: 'https://petcare.stardest.com',
    url_repo: TODO('PetCare · URL del repositorio, o null si es privado'),
    image: '/projects/petcare.webp',
    embed: true,
  },
  {
    id: 'oxis-web',
    title: { es: 'Sitio web de Oxis', en: 'Oxis website' },
    category: { es: 'Sitio de empresa', en: 'Company website' },
    description: {
      es: 'Sitio de Oxis, la agencia que cofundé para llevar negocios tradicionales al entorno digital.',
      en: 'Website for Oxis, the agency I co-founded to take traditional businesses online.',
    },
    problem: TODO('Oxis · qué problema resolvía el sitio: { es, en }'),
    solution: TODO('Oxis · qué construiste tú en el sitio: { es, en }'),
    result: TODO('Oxis · resultado real: { es, en }'),
    role: { es: 'Software Development Manager', en: 'Software Development Manager' },
    tech: ['React'],
    url_demo: 'https://oxis.mx/',
    url_repo: TODO('Oxis · URL del repositorio, o null si es privado'),
    image: '/projects/oxis.webp',
    // Comprobado el 2026-11-28: responde X-Frame-Options: DENY y CSP frame-ancestors 'none'.
    embed: false,
  },
  {
    id: 'landing',
    title: TODO('Landing · nombre del cliente o del sitio'),
    category: { es: 'Landing page', en: 'Landing page' },
    description: TODO('Landing · descripción corta: { es, en }'),
    problem: TODO('Landing · problema: { es, en }'),
    solution: TODO('Landing · solución: { es, en }'),
    result: TODO('Landing · resultado: { es, en }'),
    role: TODO('Landing · tu rol: { es, en }'),
    tech: TODO("Landing · tecnologías: ['...']"),
    url_demo: TODO('Landing · URL pública, o null si no hay'),
    url_repo: TODO('Landing · repositorio, o null'),
    image: TODO("Landing · captura en public/projects/landing.webp y luego '/projects/landing.webp'"),
    embed: true,
  },
  {
    id: 'kikos',
    title: "Taquería KIKO'S",
    category: { es: 'PWA', en: 'PWA' },
    description: TODO("KIKO'S · descripción corta: { es, en }"),
    problem: TODO("KIKO'S · problema: { es, en }"),
    solution: TODO("KIKO'S · solución: { es, en }"),
    result: TODO("KIKO'S · resultado: { es, en }"),
    role: TODO("KIKO'S · tu rol: { es, en }"),
    tech: TODO("KIKO'S · tecnologías: ['...']"),
    url_demo: TODO("KIKO'S · URL pública, o null si no hay"),
    url_repo: TODO("KIKO'S · repositorio, o null"),
    image: TODO("KIKO'S · captura en public/projects/kikos.webp y luego '/projects/kikos.webp'"),
    embed: true,
  },
  {
    id: 'pos',
    title: TODO('POS · nombre del sistema o del cliente'),
    category: { es: 'Punto de venta (POS)', en: 'Point of sale (POS)' },
    description: TODO('POS · descripción corta: { es, en }'),
    problem: TODO('POS · problema: { es, en }'),
    solution: TODO('POS · solución: { es, en }'),
    result: TODO('POS · resultado: { es, en }'),
    role: TODO('POS · tu rol: { es, en }'),
    tech: TODO("POS · tecnologías: ['...']"),
    url_demo: TODO('POS · URL pública, o null si no hay'),
    url_repo: TODO('POS · repositorio, o null'),
    image: TODO("POS · captura sin datos reales de clientes en public/projects/pos.webp y luego '/projects/pos.webp'"),
    embed: true,
  },
  {
    id: 'dashboard',
    title: TODO('Dashboard · nombre del sistema o del cliente'),
    category: { es: 'Dashboard', en: 'Dashboard' },
    description: TODO('Dashboard · descripción corta: { es, en }'),
    problem: TODO('Dashboard · problema: { es, en }'),
    solution: TODO('Dashboard · solución: { es, en }'),
    result: TODO('Dashboard · resultado: { es, en }'),
    role: TODO('Dashboard · tu rol: { es, en }'),
    tech: TODO("Dashboard · tecnologías: ['...']"),
    url_demo: TODO('Dashboard · URL pública, o null si no hay'),
    url_repo: TODO('Dashboard · repositorio, o null'),
    image: TODO("Dashboard · captura sin datos reales de clientes en public/projects/dashboard.webp y luego '/projects/dashboard.webp'"),
    embed: true,
  },
]
