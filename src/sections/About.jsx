import { BentoCard } from '@/components/common/BentoCard.jsx'
import { ExternalLink } from '@/components/common/ExternalLink.jsx'
import { ProfilePhoto } from '@/components/common/ProfilePhoto.jsx'
import { Icon } from '@/components/common/Icon.jsx'
import { Section } from '@/components/common/Section.jsx'
import sectionStyles from '@/components/common/Section.module.css'
import { awards, education, experience, leadershipExample } from '@/data/portfolio.js'
import { useLanguage } from '@/i18n/LanguageContext.js'
import { formatDate, localize } from '@/lib/content.js'
import styles from './About.module.css'

function Timeline({ items }) {
  return (
    <ol className={styles.timeline}>
      {items.map(({ key, title, details }) => (
        <li key={key}>
          <p className={styles.itemTitle}>{title}</p>
          {details.filter(Boolean).map((detail) => (
            <p key={detail} className={styles.itemDetail}>
              {detail}
            </p>
          ))}
        </li>
      ))}
    </ol>
  )
}

/** Cada dato pendiente (TODO) simplemente no aparece. */
function useEducationItems() {
  const { lang, t } = useLanguage()

  return education.map((item) => {
    const start = formatDate(item.startDate, lang)
    const end = formatDate(item.endDate, lang)
    const estimate = item.endIsEstimate && end && t.about.expectedGraduation.replace('{date}', end)
    const range = item.endIsEstimate ? start && t.about.since.replace('{date}', start) : [start, end].filter(Boolean).join(' – ')

    return {
      key: item.id,
      title: localize(item.title, lang),
      details: [localize(item.institution, lang), [localize(item.status, lang), estimate].filter(Boolean).join(' · '), range],
    }
  })
}

export function About() {
  const { lang, t } = useLanguage()
  const { about } = t
  const educationItems = useEducationItems()
  // El ejemplo concreto, cuando exista, reemplaza al párrafo general sobre liderazgo y resiliencia.
  const [intro, general] = about.profile
  const paragraphs = [intro, localize(leadershipExample, lang) ?? general]
  const start = formatDate(experience.startDate, lang)
  const achievements = experience.achievements.map((item) => localize(item, lang)).filter(Boolean)

  return (
    <Section id="about" eyebrow={about.eyebrow} title={about.title}>
      <div className="bento">
        <BentoCard role="article" className="span-7">
          <h3 className={sectionStyles.label}>{about.profileTitle}</h3>
          <div className={styles.photoRow}>
            <ProfilePhoto />
          </div>
          <div className={styles.text}>
            {paragraphs.map((paragraph) => (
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
          <ExternalLink href={experience.url} className={styles.company}>
            {experience.company}
            <Icon name="arrowUpRight" />
          </ExternalLink>
          <p className={styles.role}>{localize(experience.role, lang)}</p>
          {start && <p className={styles.since}>{about.since.replace('{date}', start)}</p>}
          <p className={styles.muted}>{localize(experience.summary, lang)}</p>
          {achievements.length > 0 && (
            <ul className={styles.achievements}>
              {achievements.map((achievement) => (
                <li key={achievement}>{achievement}</li>
              ))}
            </ul>
          )}
        </BentoCard>

        <BentoCard role="article" className="span-7">
          <h3 className={sectionStyles.label}>{about.educationLabel}</h3>
          <Timeline items={educationItems} />
        </BentoCard>

        <BentoCard role="article" className="span-5">
          <h3 className={sectionStyles.label}>{about.achievementsLabel}</h3>
          <Timeline
            items={awards.map((award) => ({
              key: award.title.es,
              title: localize(award.title, lang),
              details: [award.detail, localize(award.context, lang)],
            }))}
          />
        </BentoCard>
      </div>
    </Section>
  )
}
