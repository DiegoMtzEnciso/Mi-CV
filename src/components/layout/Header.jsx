import { LanguageSwitch } from '@/components/common/LanguageSwitch.jsx'
import { GlassPanel } from '@/components/glassyui/glass-panel'
import { useLanguage } from '@/i18n/LanguageContext.js'
import styles from './Header.module.css'

export function Header() {
  const { t } = useLanguage()

  return (
    <header className={`${styles.header} container`}>
      <GlassPanel variant="pill" preset="standard" className={styles.bar}>
        <a href="#home" className={styles.brand} aria-label={t.a11y.home}>
          diego<span>.</span>mtz
        </a>
        <div className={styles.lang}>
          <LanguageSwitch />
        </div>
      </GlassPanel>
    </header>
  )
}
