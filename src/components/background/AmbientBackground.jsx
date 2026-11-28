import styles from './AmbientBackground.module.css'

const orbs = ['violet', 'blue', 'cyan', 'pink']

export function AmbientBackground() {
  return (
    <div className={styles.background} aria-hidden="true">
      {orbs.map((orb) => (
        <span key={orb} className={`${styles.orb} ${styles[orb]}`} />
      ))}
    </div>
  )
}
