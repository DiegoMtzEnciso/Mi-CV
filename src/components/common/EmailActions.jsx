import { GlassButton } from '@/components/glassyui/glass-button'
import { GlassTooltip, GlassTooltipContent, GlassTooltipTrigger } from '@/components/glassyui/glass-tooltip'
import { profile } from '@/data/profile.js'
import { useCopyToClipboard } from '@/hooks/useCopyToClipboard.js'
import { useLanguage } from '@/i18n/LanguageContext.js'
import { Icon } from './Icon.jsx'
import styles from './Actions.module.css'

/** Enviar correo + copiar dirección. `children` se coloca en la misma fila de acciones. */
export function EmailActions({ children, className = '' }) {
  const { t } = useLanguage()
  const { status, copy } = useCopyToClipboard()
  const copied = status === 'copied'

  const message = { copied: t.actions.copied, error: t.actions.copyError, idle: '' }[status]

  return (
    <div className={className}>
      <div className={styles.group}>
        <GlassButton asChild variant="prominent" className={styles.action}>
          <a href={profile.mailto}>
            <Icon name="mail" />
            {t.actions.email}
          </a>
        </GlassButton>
        <GlassTooltip>
          <GlassTooltipTrigger asChild>
            <GlassButton
              variant="soft"
              className={styles.icon}
              onClick={() => copy(profile.email)}
              aria-label={t.actions.copy}
            >
              <span className={styles.icons}>
                <span className={copied ? styles.hidden : ''}>
                  <Icon name="copy" />
                </span>
                <span className={`${styles.done} ${copied ? '' : styles.hidden}`}>
                  <Icon name="check" />
                </span>
              </span>
            </GlassButton>
          </GlassTooltipTrigger>
          <GlassTooltipContent>{t.actions.copy}</GlassTooltipContent>
        </GlassTooltip>
      </div>
      {children}
      <p className={`${styles.feedback} ${status === 'error' ? styles.error : ''}`} role="status">
        {message}
      </p>
    </div>
  )
}
