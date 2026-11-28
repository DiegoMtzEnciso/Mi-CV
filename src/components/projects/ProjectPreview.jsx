import { ExternalLink } from '@/components/common/ExternalLink.jsx'
import { Icon } from '@/components/common/Icon.jsx'
import { useLanguage } from '@/i18n/LanguageContext.js'
import styles from './ProjectPreview.module.css'

/** Captura del proyecto. Con URL es un enlace real; sin URL, solo la imagen. */
export function ProjectPreview({ title, url, image }) {
  const { t } = useLanguage()

  const media = image ? (
    <img
      src={image}
      alt={url ? '' : t.projects.imageAlt.replace('{title}', title)}
      width="1280"
      height="720"
      loading="lazy"
      decoding="async"
    />
  ) : (
    // Marcador temporal mientras no exista el archivo en public/projects/.
    <span className={styles.placeholder} aria-hidden={url ? true : undefined}>
      {title}
    </span>
  )

  if (!url) return <div className={styles.preview}>{media}</div>

  // El nombre accesible del enlace es aria-label; incluye el aviso de pestaña nueva.
  const label = `${t.projects.openSiteOf.replace('{title}', title)} ${t.a11y.newTab}`

  return (
    <ExternalLink href={url} className={`${styles.preview} ${styles.link}`} aria-label={label}>
      {media}
      <span className={styles.arrow} aria-hidden="true">
        <Icon name="arrowUpRight" size={18} />
      </span>
    </ExternalLink>
  )
}
