# Portafolio de Diego Martínez

Landing tipo CV en React + Vite con estética Liquid Glass (macOS / iOS), modo claro y oscuro,
y componentes de [Glassy UI](https://glassyui.com) en `src/components/glassyui/`.
Tailwind v4 + shadcn configurados; el diseño propio usa CSS Modules. Alias `@/` = `src/`.

```bash
npm install
npm run dev      # http://localhost:5173
npm run lint
npm run build    # salida en dist/
npm run preview
```

## Estructura

```
plugins/site.js         detecta CV, foto y capturas; completa el SEO
src/
  main.jsx  App.jsx     proveedores (GlassProvider, idioma, tooltips) y página
  styles/               tokens.css (colores por tema) y global.css (base, bento, animaciones)
  i18n/ data/           textos ES/EN y contenido (enlaces, proyectos, habilidades, filtros)
  hooks/                useThemeToggle, useReveal, useActiveSection, useCopyToClipboard
  lib/                  theme.js (tema y respaldo de la transición), utils.js (shadcn)
  components/
    glassyui/           componentes instalados con la CLI de shadcn
    common/             piezas del portafolio construidas sobre Glassy UI
    projects/           tarjeta de proyecto y captura enlazada
    layout/             Header, AppDock, Footer
    background/         orbes ambientales
    ui/                 reservado para shadcn
  sections/             Hero, About, Projects, Stack, Contact
```

## Tareas comunes

- **Completar datos:** todo lo pendiente está en `src/data/portfolio.js`; busca `TODO(`.
  Un campo pendiente no se muestra.
- **Actualizar la captura de KIKO'S:** `npm run capture:kikos` (usa tu Chrome).
- **Añadir un proyecto:** un objeto en `projects` con su captura (1280 px, WebP) en `public/projects/`.
- **Activar el CV:** copia el PDF a `public/cv-diego-martinez.pdf`. El archivo actual es temporal: solo se ofrece en desarrollo.
- **Foto de perfil (opcional):** `public/avatar.jpg`, cuadrada.
- **Textos de la interfaz:** `src/i18n/translations.js` (ES y EN con las mismas claves).
- **Cambiar colores, radios o duraciones:** `src/styles/tokens.css` (hay valores para cada tema).
- **Imagen para compartir:** `public/og.png` (1200×630).
- **Actualizar Glassy UI:** `npx shadcn@4.14.1 add @glassyui/<componente>` sobrescribe esos archivos;
  los ajustes propios están fuera de `components/glassyui/`.
- **Compartir la versión en inglés:** añade `?lang=en` a la URL.

## Criterios de diseño

- Tema: sigue el del sistema hasta que la persona elige uno (se guarda en `glassy-ui-preferences`).
  El script de `index.html` lo aplica antes del primer pintado.
- Cambio de tema: desenfoque + crossfade con View Transitions API; velo de vidrio como respaldo.
- Entrada escalonada con `cubic-bezier(0.22, 1, 0.36, 1)`; se respeta `prefers-reduced-motion`.
- Los orbes no se animan, para no recalcular el `backdrop-filter` en cada fotograma.
- Si cambias colores o la opacidad del vidrio, vuelve a revisar el contraste en ambos temas.

## Variables de entorno

Ver `.env.example`. Para el despliegue, ponlas en `.env.production` (valores públicos) y súbelo a Git:
así no dependes de que el servidor permita configurar variables.

## Despliegue en StarDest

El `Dockerfile` compila con Node 22 y sirve `dist/` con nginx en el puerto 80.

1. Sube el repositorio a GitHub (rama `main`). Si es privado, guarda tu token de GitHub en StarDest.
2. En StarDest indica la URL del repositorio, la rama `main` y un subdominio.
3. Para redesplegar en cada `git push`, crea un webhook en GitHub con `https://stardest.com/webhook`
   y el secreto que muestra StarDest al terminar el despliegue.

Para activar el CV, añade `public/cv-diego-martinez.pdf`, haz commit y push.
