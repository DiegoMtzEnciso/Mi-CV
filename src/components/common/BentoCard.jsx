import { GlassPanel } from '@/components/glassyui/glass-panel'
import { useReveal } from '@/hooks/useReveal.js'
import styles from './BentoCard.module.css'

/** GlassPanel con entrada escalonada y elevación al pasar el cursor. */
export function BentoCard({ className = '', preset = 'standard', children, ...props }) {
  const ref = useReveal()

  return (
    <GlassPanel
      ref={ref}
      data-reveal
      variant="panel"
      preset={preset}
      interactive
      className={`${styles.card} ${className}`}
      {...props}
    >
      {children}
    </GlassPanel>
  )
}
