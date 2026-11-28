import { BentoCard } from '@/components/common/BentoCard.jsx'
import { Icon } from '@/components/common/Icon.jsx'
import { LinkButton } from '@/components/common/LinkButton.jsx'
import { Section } from '@/components/common/Section.jsx'
import { TagList } from '@/components/common/TagList.jsx'
import { GlassBadge } from '@/components/glassyui/glass-badge'
import { projects } from '@/data/projects.js'
import { useLanguage } from '@/i18n/LanguageContext.js'
import styles from './Projects.module.css'

const badgeTone = { cyan: 'blue', violet: 'purple' }

function ProjectCard({ project }) {
  const { t } = useLanguage()
  const copy = t.projects.items[project.id]
  const tone = badgeTone[project.accent]

  return (
    <BentoCard role="article" className={`${styles.card} ${styles[project.accent]} span-6`}>
      <GlassBadge tone={tone}>{copy.kind}</GlassBadge>
      <h3 className={styles.name}>{project.name}</h3>
      <p className={styles.description}>{copy.description}</p>

      <div className={styles.meta}>
        <dl className={styles.role}>
          <dt>{t.projects.roleLabel}</dt>
          <dd>{copy.role}</dd>
        </dl>
        <TagList items={project.tech} tone={tone} />
      </div>

      <div className={styles.footer}>
        <LinkButton href={project.url}>
          {t.actions.visit}
          <span className="visually-hidden">: {project.name}</span>
          <Icon name="arrowUpRight" size={16} />
        </LinkButton>
      </div>
    </BentoCard>
  )
}

export function Projects() {
  const { t } = useLanguage()

  return (
    <Section id="projects" eyebrow={t.projects.eyebrow} title={t.projects.title}>
      <div className="bento">
        {projects.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>
    </Section>
  )
}
