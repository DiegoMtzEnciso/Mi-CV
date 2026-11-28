import { GlassButton } from '@/components/glassyui/glass-button'
import { profile } from '@/data/profile.js'
import { useCopyToClipboard } from '@/hooks/useCopyToClipboard.js'
import { useLanguage } from '@/i18n/LanguageContext.js'
import { CvButton } from './CvButton.jsx'
import { Icon } from './Icon.jsx'
import { IconAction } from './IconAction.jsx'
import actionStyles from './Actions.module.css'
import iconStyles from './IconAction.module.css'
import styles from './HeroActions.module.css'

export function HeroActions() {
  const { t } = useLanguage()
  const { status, copy } = useCopyToClipboard()
  const copied = status === 'copied'
  const message = { copied: t.actions.copied, error: t.actions.copyError, idle: '' }[status]

  return (
    <div className={styles.actions}>
      <div className={styles.buttons}>
        <CvButton variant="prominent" />
        {/* Sin CV disponible, el correo pasa a ser la acción principal. */}
        <GlassButton asChild variant={profile.cv.available ? 'soft' : 'prominent'} className={actionStyles.action}>
          <a href={profile.mailto}>
            <Icon name="mail" />
            {t.actions.email}
          </a>
        </GlassButton>
      </div>
      <div className={styles.icons}>
        <IconAction href={profile.github} label="GitHub">
          <Icon name="github" size={20} />
        </IconAction>
        <IconAction href={profile.linkedin} label="LinkedIn">
          <Icon name="linkedin" size={20} />
        </IconAction>
        <IconAction label={t.actions.copy} onClick={() => copy(profile.email)}>
          <span className={iconStyles.swap}>
            <span className={copied ? iconStyles.hidden : ''}>
              <Icon name="copy" size={20} />
            </span>
            <span className={`${iconStyles.done} ${copied ? '' : iconStyles.hidden}`}>
              <Icon name="check" size={20} />
            </span>
          </span>
        </IconAction>
      </div>
      <p className={`${styles.feedback} ${status === 'error' ? actionStyles.error : actionStyles.done}`} role="status">
        {message}
      </p>
    </div>
  )
}
