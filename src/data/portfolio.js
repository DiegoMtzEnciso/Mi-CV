/*
 * CONTENIDO DEL PORTAFOLIO
 *
 * Aquí está todo lo que falta por completar. Busca "TODO(" para ver la lista.
 * - Un campo con TODO(...) NO se muestra en la página.
 * - Para completarlo, reemplaza TODO(...) por el dato real.
 * - Textos que cambian con el idioma: { es: '...', en: '...' }.
 * - Fechas: 'AAAA-MM' (ej. '2024-03') o solo 'AAAA'.
 *
 * No importes aquí componentes ni nada del navegador: plugins/site.js también lo lee.
 */
export const TODO = (hint) => Object.freeze({ todo: hint })

// URL del sitio de KIKO'S: cámbiala aquí. Si queda como TODO(...) o null, no se muestra ningún enlace.
const KIKOS_URL = 'https://kikos.stardest.com'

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
// Sobre mí: hoy se muestra un párrafo general sobre liderazgo y resiliencia
// (translations.js). Al completar este campo, tu ejemplo concreto lo reemplaza.
// ---------------------------------------------------------------------------
export const leadershipExample = TODO(
  'Un ejemplo concreto de liderazgo o resiliencia: qué pasó, qué hiciste y cómo terminó { es, en }',
)

// ---------------------------------------------------------------------------
// Resultados (prueba social): cifras o testimonios REALES.
// Cada espacio se publica cuando `value` y `label` están completos. En `npm run dev`
// se ven también los pendientes. Si ninguno está completo, el bloque no existe en producción.
//   Cifra:      value: { es: '…', en: '…' }, label: { es: 'qué mide', en: '…' }
//   Testimonio: kind: 'quote', value: la cita, label: quién la dijo (con su permiso)
// ---------------------------------------------------------------------------
export const results = [
  { id: 'result-1', kind: 'metric', value: TODO('Resultado 1: cifra o cita { es, en }'), label: TODO('Resultado 1: qué mide o quién lo dijo { es, en }') },
  { id: 'result-2', kind: 'metric', value: TODO('Resultado 2: cifra o cita { es, en }'), label: TODO('Resultado 2: qué mide o quién lo dijo { es, en }') },
  { id: 'result-3', kind: 'quote', value: TODO('Resultado 3: testimonio { es, en }'), label: TODO('Resultado 3: autor del testimonio, con su permiso { es, en }') },
]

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
    // Opcional: una línea de contexto.
    context: TODO('Concurso de C: contexto (organizador, participantes…) { es, en }'),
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
// `level`: 'main' (Principal) · 'intermediate' (Intermedio) · 'learning' (Aprendiendo).
// Sin nivel, la tecnología se muestra sin encabezado (en `npm run dev`, como pendiente).
export const stackLevels = ['main', 'intermediate', 'learning']

export const stackGroups = [
  {
    id: 'frontend',
    span: 4,
    items: [
      { name: 'React', level: TODO('Nivel de React') },
      { name: 'JavaScript (ES6+)', level: TODO('Nivel de JavaScript (ES6+)') },
      { name: 'Vite', level: TODO('Nivel de Vite') },
      { name: 'Tailwind CSS', level: TODO('Nivel de Tailwind CSS') },
      { name: 'HTML5', level: TODO('Nivel de HTML5') },
      { name: 'CSS3', level: TODO('Nivel de CSS3') },
    ],
  },
  {
    id: 'backend',
    span: 4,
    items: [
      { name: 'Node.js', level: TODO('Nivel de Node.js') },
      { name: 'Express', level: TODO('Nivel de Express') },
      { name: 'Supabase', level: TODO('Nivel de Supabase') },
      { name: 'PostgreSQL', level: TODO('Nivel de PostgreSQL') },
      { name: 'MySQL', level: TODO('Nivel de MySQL') },
    ],
  },
  {
    id: 'iot',
    span: 4,
    items: [
      { name: 'ESP32', level: TODO('Nivel de ESP32') },
      { name: 'Arduino', level: TODO('Nivel de Arduino') },
      { name: 'C (AVR)', level: TODO('Nivel de C (AVR)') },
      { name: 'MQTT', level: TODO('Nivel de MQTT') },
    ],
  },
]

export const aiTools = ['Claude Code', 'Gemini', 'GitHub Copilot', 'Codex', 'OpenCode']

// ---------------------------------------------------------------------------
// Proyectos
//
//  image     Captura 1280×800 en WebP dentro de public/projects/. Ej.: '/projects/pos.webp'
//  url_demo  URL del sitio. Sin ella no se muestra ningún enlace.
//  url_repo  Usa null si el repositorio es privado.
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
    solution: {
      es: 'El frontend en React de un dashboard para monitorear un dispensador de comida para perros, con historial de alimentación. El sistema usa ESP32 y MQTT.',
      en: 'The React frontend of a dashboard to monitor a dog food dispenser, with its feeding history. The system uses ESP32 and MQTT.',
    },
    result: TODO('PetCare · resultado real (sin cifras inventadas): { es, en }'),
    role: { es: 'Desarrollador Frontend', en: 'Frontend Developer' },
    tech: ['React', 'ESP32', 'MQTT'],
    url_demo: 'https://petcare.stardest.com',
    url_repo: TODO('PetCare · URL del repositorio, o null si es privado'),
    image: '/projects/petcare.webp',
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
  },
  {
    id: 'kikos',
    title: "Taquería KIKO'S",
    category: { es: 'PWA', en: 'PWA' },
    description: {
      es: 'PWA con menú y pedidos por WhatsApp para una taquería de carnes asadas y tacos.',
      en: 'A PWA with a menu and WhatsApp ordering for a grilled meat and taco shop.',
    },
    problem: TODO("KIKO'S · problema que resolvía: { es, en }"),
    solution: TODO("KIKO'S · qué construiste tú: { es, en }"),
    result: TODO("KIKO'S · resultado o métrica real: { es, en }"),
    role: { es: 'Desarrollador Frontend', en: 'Frontend Developer' },
    tech: ['React'],
    url_demo: KIKOS_URL,
    url_repo: TODO("KIKO'S · URL del repositorio, o null si es privado"),
    // Captura de 1280 px de ancho. Mientras el archivo no exista se muestra un marcador temporal.
    image: '/projects/kikos.webp',
  },
]
