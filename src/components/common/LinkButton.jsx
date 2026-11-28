import { GlassButton } from '@/components/glassyui/glass-button'
import { ExternalLink } from './ExternalLink.jsx'
import styles from './Actions.module.css'

/** Enlace externo con el material de GlassButton. */
export function LinkButton({ href, variant = 'soft', children }) {
  return (
    <GlassButton asChild variant={variant} className={styles.action}>
      <ExternalLink href={href}>{children}</ExternalLink>
    </GlassButton>
  )
}
