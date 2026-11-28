import { BentoCard } from '@/components/common/BentoCard.jsx'
import { CvButton } from '@/components/common/CvButton.jsx'
import { EmailActions } from '@/components/common/EmailActions.jsx'
import { Icon } from '@/components/common/Icon.jsx'
import { LinkButton } from '@/components/common/LinkButton.jsx'
import { GlassBadge } from '@/components/glassyui/glass-badge'
import { experience } from '@/data/portfolio.js'
import { profile } from '@/data/profile.js'
import { useLanguage } from '@/i18n/LanguageContext.js'
import { useState } from 'react'
import styles from './Hero.module.css'

export function Hero() {
  const { t } = useLanguage()
  const { hero } = t
  // Si el archivo falla al cargar, el diseño se ajusta como si no hubiera foto.
  const [avatarFailed, setAvatarFailed] = useState(false)
  const avatar = avatarFailed ? null : profile.avatar

  return (
    <section id="home" className={`${styles.hero} container bento`} aria-labelledby="hero-title">
      <BentoCard preset="prominent" lens className={`${styles.main} span-8`}>
        <div className={styles.identity}>
          {avatar && (
            <img
              src={avatar}
              alt={hero.avatarAlt}
              width="88"
              height="88"
              decoding="async"
              className={styles.avatar}
              onError={() => setAvatarFailed(true)}
            />
          )}
          <GlassBadge tone="green" dot className={styles.badge}>
            {hero.statusLabel}
          </GlassBadge>
        </div>
        <h1 id="hero-title" className={styles.name}>
          {profile.name}
        </h1>
        <p className={styles.role}>{hero.role}</p>
        <p className={styles.education}>{hero.education}</p>
        <p className={styles.value}>{hero.value}</p>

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
        </EmailActions>
      </BentoCard>

      <div className={`${styles.side} span-4`}>
        <BentoCard>
          <h2 className={styles.cardTitle}>{hero.statusTitle}</h2>
          <ul className={styles.list}>
            {hero.statusItems.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </BentoCard>

        <BentoCard className={styles.current}>
          <p className={styles.kicker}>{hero.currentLabel}</p>
          <h2 className={styles.cardTitle}>{hero.currentTitle}</h2>
          <p className={styles.currentText}>{hero.currentText}</p>
          <div className={styles.currentAction}>
            <LinkButton href={experience.url}>
              oxis.mx
              <Icon name="arrowUpRight" size={15} />
            </LinkButton>
          </div>
        </BentoCard>
      </div>
    </section>
  )
}
