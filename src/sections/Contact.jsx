import { BentoCard } from '@/components/common/BentoCard.jsx'
import { CvButton } from '@/components/common/CvButton.jsx'
import { EmailActions } from '@/components/common/EmailActions.jsx'
import { Icon } from '@/components/common/Icon.jsx'
import { LinkButton } from '@/components/common/LinkButton.jsx'
import { profile } from '@/data/profile.js'
import { useLanguage } from '@/i18n/LanguageContext.js'
import { calendlyUrl } from '@/lib/env.js'
import styles from './Contact.module.css'

export function Contact() {
  const { t } = useLanguage()
  const { contact } = t

  return (
    <section id="contact" className={`${styles.section} container bento`} aria-labelledby="contact-title">
      <BentoCard preset="prominent" className={`${styles.card} span-12`}>
        <p className={styles.eyebrow}>{contact.eyebrow}</p>
        <h2 id="contact-title" className={styles.title}>
          {contact.title}
        </h2>
        <p className={styles.text}>{contact.text}</p>
        <a href={profile.mailto} className={styles.email}>
          {profile.email}
        </a>

        <EmailActions className={styles.actions}>
          <LinkButton href={profile.github}>
            <Icon name="github" />
            GitHub
          </LinkButton>
          <LinkButton href={profile.linkedin}>
            <Icon name="linkedin" />
            LinkedIn
          </LinkButton>
          <CvButton />
          {calendlyUrl && <LinkButton href={calendlyUrl}>{t.contact.schedule}</LinkButton>}
        </EmailActions>
      </BentoCard>
    </section>
  )
}
