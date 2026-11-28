import { BentoCard } from '@/components/common/BentoCard.jsx'
import { Icon } from '@/components/common/Icon.jsx'
import { LinkButton } from '@/components/common/LinkButton.jsx'
import { TagList } from '@/components/common/TagList.jsx'
import { GlassBadge } from '@/components/glassyui/glass-badge'
import { GlassButton } from '@/components/glassyui/glass-button'
import { useLanguage } from '@/i18n/LanguageContext.js'
import { isFilled, isPublished, localize } from '@/lib/content.js'
import actionStyles from '@/components/common/Actions.module.css'
import styles from './ProjectCard.module.css'

const details = ['problem', 'solution', 'result']

export function ProjectCard({ project, onOpenDemo }) {
  const { lang, t } = useLanguage()

  const category = localize(project.category, lang)
  const title = localize(project.title, lang) ?? category
  const description = localize(project.description, lang)
  const role = localize(project.role, lang)
  // La captura solo se usa si el archivo existe en public/projects/.
  const image = __PUBLIC_ASSETS__.projects.includes(project.image) ? project.image : null
  const demoUrl = isFilled(project.url_demo) ? project.url_demo : null
  const draft = !isPublished(project)
  const filledDetails = details.filter((key) => localize(project[key], lang))

  return (
    <BentoCard role="article" className={`${styles.card} span-6`}>
      <div className={styles.preview}>
        {image ? (
          <img
            src={image}
            alt={t.projects.imageAlt.replace('{title}', title)}
            width="1280"
            height="800"
            loading="lazy"
            decoding="async"
          />
        ) : (
          <p className={styles.noImage}>{draft ? t.projects.noImage : title}</p>
        )}
      </div>

      <div className={styles.badges}>
        <GlassBadge tone="blue">{category}</GlassBadge>
        {draft && <GlassBadge tone="orange">{t.projects.draft}</GlassBadge>}
      </div>
      <h3 className={styles.name}>{title}</h3>
      {description && <p className={styles.description}>{description}</p>}

      {filledDetails.length > 0 && (
        <dl className={styles.details}>
          {filledDetails.map((key) => (
            <div key={key}>
              <dt>{t.projects[key]}</dt>
              <dd>{localize(project[key], lang)}</dd>
            </div>
          ))}
        </dl>
      )}

      <div className={styles.meta}>
        {role && (
          <dl className={styles.role}>
            <dt>{t.projects.roleLabel}</dt>
            <dd>{role}</dd>
          </dl>
        )}
        {isFilled(project.tech) && <TagList items={project.tech} />}
      </div>

      <div className={styles.footer}>
        {demoUrl && (
          <GlassButton
            variant="prominent"
            className={actionStyles.action}
            aria-haspopup="dialog"
            onClick={(event) =>
              onOpenDemo({ title, url: demoUrl, image, embed: project.embed, opener: event.currentTarget })
            }
          >
            {t.projects.liveDemo}
            <span className="visually-hidden">: {title}</span>
          </GlassButton>
        )}
        {demoUrl && (
          <LinkButton href={demoUrl}>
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
