import { useReveal } from '@/hooks/useReveal.js'
import styles from './Section.module.css'

export function Section({ id, eyebrow, title, children }) {
  const titleId = `${id}-title`
  const headerRef = useReveal()

  return (
    <section id={id} className={`${styles.section} container`} aria-labelledby={titleId}>
      <header ref={headerRef} data-reveal className={styles.header}>
        <p className={styles.eyebrow}>{eyebrow}</p>
        <h2 id={titleId} className={styles.title}>
          {title}
        </h2>
      </header>
      {children}
    </section>
  )
}
