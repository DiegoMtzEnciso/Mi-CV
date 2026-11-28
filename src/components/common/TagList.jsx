import { GlassBadge } from '@/components/glassyui/glass-badge'
import styles from './TagList.module.css'

export function TagList({ items, tone = 'neutral', label }) {
  return (
    <ul className={styles.list} aria-label={label}>
      {items.map((item) => (
        <li key={item}>
          <GlassBadge tone={tone} className={styles.tag}>
            {item}
          </GlassBadge>
        </li>
      ))}
    </ul>
  )
}
