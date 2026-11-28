import { useState } from 'react'
import { Section } from '@/components/common/Section.jsx'
import { DemoModal } from '@/components/projects/DemoModal.jsx'
import { ProjectCard } from '@/components/projects/ProjectCard.jsx'
import { projects } from '@/data/portfolio.js'
import { useLanguage } from '@/i18n/LanguageContext.js'

export function Projects() {
  const { t } = useLanguage()
  const [demo, setDemo] = useState(null)

  return (
    <Section id="projects" eyebrow={t.projects.eyebrow} title={t.projects.title}>
      <div className="bento">
        {projects.map((project) => (
          <ProjectCard key={project.id} project={project} onOpenDemo={setDemo} />
        ))}
      </div>
      <DemoModal demo={demo} onClose={() => setDemo(null)} />
    </Section>
  )
}
