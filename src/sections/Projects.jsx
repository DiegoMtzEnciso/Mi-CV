import { useState } from 'react'
import { Section } from '@/components/common/Section.jsx'
import { DemoModal } from '@/components/projects/DemoModal.jsx'
import { ProjectCard } from '@/components/projects/ProjectCard.jsx'
import { projects } from '@/data/portfolio.js'
import { useLanguage } from '@/i18n/LanguageContext.js'
import { isPublished } from '@/lib/content.js'

// Los borradores (sin captura ni demo) solo se ven con `npm run dev`.
const visibleProjects = projects.filter((project) => import.meta.env.DEV || isPublished(project))

export function Projects() {
  const { t } = useLanguage()
  const [demo, setDemo] = useState(null)

  return (
    <Section id="projects" eyebrow={t.projects.eyebrow} title={t.projects.title}>
      <div className="bento">
        {visibleProjects.map((project) => (
          <ProjectCard key={project.id} project={project} onOpenDemo={setDemo} />
        ))}
      </div>
      <DemoModal demo={demo} onClose={() => setDemo(null)} />
    </Section>
  )
}
