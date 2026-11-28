import { GlassButton } from '@/components/glassyui/glass-button'
import { profile } from '@/data/profile.js'
import { useLanguage } from '@/i18n/LanguageContext.js'
import { Icon } from './Icon.jsx'
import styles from './Actions.module.css'

export function CvButton() {
  const { t } = useLanguage()

  if (!profile.cv.available) {
    return (
      <GlassButton variant="soft" disabled className={`${styles.action} ${styles.pending}`}>
        <Icon name="download" />
        {t.actions.cvSoon}
      </GlassButton>
    )
  }

  return (
    <GlassButton asChild variant="soft" className={styles.action}>
      <a href={profile.cv.href} download={profile.cv.fileName}>
        <Icon name="download" />
        {t.actions.downloadCv}
      </a>
    </GlassButton>
  )
}
