import { Section } from '@/components/common/Section.jsx'
import { ProjectCard } from '@/components/projects/ProjectCard.jsx'
import { projects } from '@/data/portfolio.js'
import { useLanguage } from '@/i18n/LanguageContext.js'
import styles from './Projects.module.css'

export function Projects() {
  const { t } = useLanguage()

  return (
    <Section id="projects" eyebrow={t.projects.eyebrow} title={t.projects.title}>
      <div className={styles.grid}>
        {projects.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>
    </Section>
  )
}
