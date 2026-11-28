import { BentoCard } from '@/components/common/BentoCard.jsx'
import { ExternalLink } from '@/components/common/ExternalLink.jsx'
import { Icon } from '@/components/common/Icon.jsx'
import { Section } from '@/components/common/Section.jsx'
import sectionStyles from '@/components/common/Section.module.css'
import { profile } from '@/data/profile.js'
import { useLanguage } from '@/i18n/LanguageContext.js'
import styles from './About.module.css'

function Timeline({ items }) {
  return (
    <ol className={styles.timeline}>
      {items.map(({ title, detail }) => (
        <li key={title}>
          <p className={styles.itemTitle}>{title}</p>
          <p className={styles.itemDetail}>{detail}</p>
        </li>
      ))}
    </ol>
  )
}

export function About() {
  const { t } = useLanguage()
  const { about } = t

  return (
    <Section id="about" eyebrow={about.eyebrow} title={about.title}>
      <div className="bento">
        <BentoCard role="article" className="span-7">
          <h3 className={sectionStyles.label}>{about.profileTitle}</h3>
          <div className={styles.text}>
            {about.profile.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
          <p className={styles.languages}>
            <span>{about.languagesLabel}</span>
            {about.languages}
          </p>
        </BentoCard>

        <BentoCard role="article" className="span-5">
          <h3 className={sectionStyles.label}>{about.experienceLabel}</h3>
          <ExternalLink href={profile.company.url} className={styles.company}>
            {profile.company.name}
            <Icon name="arrowUpRight" />
          </ExternalLink>
          <p className={styles.role}>{about.experienceRole}</p>
          <p className={styles.muted}>{about.experienceText}</p>
        </BentoCard>

        <BentoCard role="article" className="span-7">
          <h3 className={sectionStyles.label}>{about.educationLabel}</h3>
          <Timeline items={about.education} />
        </BentoCard>

        <BentoCard role="article" className="span-5">
          <h3 className={sectionStyles.label}>{about.achievementsLabel}</h3>
          <Timeline items={about.achievements} />
        </BentoCard>
      </div>
    </Section>
  )
}
