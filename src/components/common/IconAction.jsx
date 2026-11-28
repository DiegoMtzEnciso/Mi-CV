import { forwardRef } from 'react'
import { GlassTooltip, GlassTooltipContent, GlassTooltipTrigger } from '@/components/glassyui/glass-tooltip'
import { useLanguage } from '@/i18n/LanguageContext.js'
import { ExternalLink } from './ExternalLink.jsx'
import styles from './IconAction.module.css'

const Control = forwardRef(function Control({ href, label, children, ...props }, ref) {
  const { t } = useLanguage()
  if (!href) {
    return (
      <button type="button" ref={ref} className={styles.icon} aria-label={label} {...props}>
        {children}
      </button>
    )
  }
  return (
    <ExternalLink href={href} ref={ref} className={styles.icon} aria-label={`${label} ${t.a11y.newTab}`} {...props}>
      {children}
    </ExternalLink>
  )
})

/** Acción discreta de solo icono, con nombre accesible y tooltip. Con href es un enlace. */
export function IconAction({ label, children, ...props }) {
  return (
    <GlassTooltip>
      <GlassTooltipTrigger asChild>
        <Control label={label} {...props}>
          {children}
        </Control>
      </GlassTooltipTrigger>
      <GlassTooltipContent>{label}</GlassTooltipContent>
    </GlassTooltip>
  )
}
