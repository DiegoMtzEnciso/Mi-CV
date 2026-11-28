# Portafolio de Diego Martinez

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
src/
  main.jsx  App.jsx     proveedores (GlassProvider, idioma, tooltips) y página
  styles/               tokens.css (colores por tema) y global.css (base, bento, animaciones)
  i18n/ data/           textos ES/EN y contenido (enlaces, proyectos, habilidades, filtros)
  hooks/                useThemeToggle, useReveal, useActiveSection, useCopyToClipboard
  lib/                  theme.js (tema y respaldo de la transición), utils.js (shadcn)
  components/
    glassyui/           componentes instalados con la CLI de shadcn
    common/             piezas del portafolio construidas sobre Glassy UI
    layout/             Header, AppDock, Footer
    background/         orbes ambientales
    ui/                 reservado para shadcn
  sections/             Hero, About, Projects, Stack, Contact
```

## Tareas comunes

- **Activar el CV:** copia el PDF a `public/cv-diego-martinez.pdf` y reinicia `npm run dev`
  (o vuelve a compilar). Mientras no exista, el botón muestra "CV en PDF próximamente".
- **Añadir un proyecto:** agrega un objeto en `src/data/projects.js` y sus textos en
  `projects.items.<id>` para `es` y `en` en `src/i18n/translations.js`.
- **Añadir una habilidad:** edita `src/data/skills.js`.
- **Actualizar los semestres restantes:** `about.education` en `translations.js` (ES y EN).
- **Cambiar colores, radios o duraciones:** `src/styles/tokens.css` (hay valores para cada tema).
- **Cambiar los filtros del stack:** `skillFilters` en `src/data/skills.js` y `stack.filters` en las traducciones.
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

## Despliegue en StarDest

El `Dockerfile` compila con Node 22 y sirve `dist/` con nginx en el puerto 80.

1. Sube el repositorio a GitHub (rama `main`). Si es privado, guarda tu token de GitHub en StarDest.
2. En StarDest indica la URL del repositorio, la rama `main` y un subdominio.
3. Para redesplegar en cada `git push`, crea un webhook en GitHub con `https://stardest.com/webhook`
   y el secreto que muestra StarDest al terminar el despliegue.

Para activar el CV, añade `public/cv-diego-martinez.pdf`, haz commit y push.
