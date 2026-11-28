import { BentoCard } from '@/components/common/BentoCard.jsx'
import { Icon } from '@/components/common/Icon.jsx'
import { LinkButton } from '@/components/common/LinkButton.jsx'
import { TagList } from '@/components/common/TagList.jsx'
import { GlassBadge } from '@/components/glassyui/glass-badge'
import { useLanguage } from '@/i18n/LanguageContext.js'
import { isFilled, localize } from '@/lib/content.js'
import { ProjectPreview } from './ProjectPreview.jsx'
import styles from './ProjectCard.module.css'

const details = ['problem', 'solution', 'result']

export function ProjectCard({ project }) {
  const { lang, t } = useLanguage()

  const category = localize(project.category, lang)
  const title = localize(project.title, lang) ?? category
  const description = localize(project.description, lang)
  const role = localize(project.role, lang)
  // La captura solo se usa si el archivo existe en public/projects/.
  const image = __PUBLIC_ASSETS__.projects.includes(project.image) ? project.image : null
  // Sin URL (TODO o null) no se genera ningún enlace.
  const url = isFilled(project.url_demo) ? project.url_demo : null
  // En producción solo lo completo; en desarrollo también se señala lo pendiente.
  const shownDetails = details.filter((key) => import.meta.env.DEV || localize(project[key], lang))

  return (
    <BentoCard role="article" className={styles.card}>
      <ProjectPreview title={title} url={url} image={image} />

      <div className={styles.badges}>
        <GlassBadge tone="blue">{category}</GlassBadge>
      </div>
      <h3 className={styles.name}>{title}</h3>
      {description && <p className={styles.description}>{description}</p>}

      {shownDetails.length > 0 && (
        <details className={styles.more}>
          <summary>
            {t.projects.details}
            <span className="visually-hidden">: {title}</span>
          </summary>
          <dl className={styles.details}>
            {shownDetails.map((key) => (
              <div key={key}>
                <dt>{t.projects[key]}</dt>
                <dd>{localize(project[key], lang) ?? <span className={styles.pending}>{t.dev.pending}</span>}</dd>
              </div>
            ))}
          </dl>
        </details>
      )}

      <div className={styles.meta}>
        {role && (
          <dl className={styles.role}>
            <dt>{t.projects.roleLabel}</dt>
            <dd>{role}</dd>
          </dl>
        )}
        {isFilled(project.tech) && <TagList items={project.tech} label={t.projects.techLabel} />}
      </div>

      <div className={styles.footer}>
        {url && (
          <LinkButton href={url}>
            {t.projects.openSite}
            <span className="visually-hidden">: {title}</span>
            <Icon name="arrowUpRight" size={16} />
          </LinkButton>
        )}
        {isFilled(project.url_repo) && (
          <LinkButton href={project.url_repo}>
            <Icon name="github" size={16} />
            {t.projects.repo}
          </LinkButton>
        )}
      </div>
    </BentoCard>
  )
}
