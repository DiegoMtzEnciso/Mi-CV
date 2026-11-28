// Cada elemento es un texto, o { es, en } cuando cambia según el idioma.
// `span` es el ancho de la tarjeta en la cuadrícula de 12 columnas.
export const skillGroups = [
  {
    id: 'frontend',
    span: 5,
    items: ['React', 'Next.js', 'Vite', 'JavaScript (ES6+)', 'Tailwind CSS', 'HTML5', 'CSS3', 'Bootstrap', 'Flutter / Dart'],
  },
  {
    id: 'backend',
    span: 7,
    items: [
      'Node.js',
      'Express',
      { es: 'Supabase (Auth, PostgreSQL con RLS, Storage)', en: 'Supabase (Auth, PostgreSQL with RLS, Storage)' },
      'MySQL',
      'PostgreSQL',
      'SQL Server / LocalDB',
      'Vercel',
      'GitHub',
      'Google Calendar API (OAuth)',
      { es: 'APIs de Gemini', en: 'Gemini APIs' },
      'Cloudflare Turnstile',
    ],
  },
  {
    id: 'iot',
    span: 12,
    items: [
      'ESP32',
      'Arduino',
      { es: 'ATmega328P en C/AVR', en: 'ATmega328P in C/AVR' },
      'PlatformIO',
      'Wokwi',
      { es: 'Sensores HX711 y ultrasónicos', en: 'HX711 and ultrasonic sensors' },
      { es: 'Relés', en: 'Relays' },
      { es: 'Motores', en: 'Motors' },
      'MQTT',
      'Node-RED',
    ],
  },
  {
    id: 'ai',
    span: 4,
    items: ['Gemini', 'Claude Code', 'OpenCode', 'Codex', 'GitHub Copilot'],
  },
  {
    id: 'design',
    span: 4,
    items: [
      { es: 'Diseño UI/UX', en: 'UI/UX design' },
      { es: 'Logotipos', en: 'Logo design' },
      { es: 'Renders 3D', en: '3D renders' },
      'Canva',
      'CapCut',
    ],
  },
  {
    id: 'soft',
    span: 4,
    items: [
      { es: 'Resiliencia', en: 'Resilience' },
      { es: 'Liderazgo', en: 'Leadership' },
      { es: 'Comunicación con clientes', en: 'Client communication' },
      { es: 'Aprendizaje continuo', en: 'Continuous learning' },
    ],
  },
]

// Opciones del filtro (máximo 6, límite de GlassSegmentedControl). Sin `groups` muestra todo.
// `span` fija el ancho de las tarjetas filtradas para que la cuadrícula quede completa.
export const skillFilters = [
  { id: 'all' },
  { id: 'web', groups: ['frontend', 'backend'] },
  { id: 'iot', groups: ['iot'], span: 12 },
  { id: 'ai', groups: ['ai'], span: 12 },
  { id: 'more', groups: ['design', 'soft'], span: 6 },
]
