import { GlassButton } from '@/components/glassyui/glass-button'
import { profile } from '@/data/profile.js'
import { useLanguage } from '@/i18n/LanguageContext.js'
import { Icon } from './Icon.jsx'
import styles from './Actions.module.css'

export function CvButton() {
  const { t } = useLanguage()

  // Sin public/cv.pdf no se muestra nada.
  if (!profile.cv.available) return null

  return (
    <GlassButton asChild variant="soft" className={styles.action}>
      <a href={profile.cv.href} download={profile.cv.fileName}>
        <Icon name="download" />
        {t.actions.downloadCv}
      </a>
    </GlassButton>
  )
}
