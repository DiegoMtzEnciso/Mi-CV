import { useLanguage } from '@/i18n/LanguageContext.js'
import { Icon } from '@/components/common/Icon.jsx'
import styles from './Footer.module.css'

const year = new Date().getFullYear()

export function Footer() {
  const { t } = useLanguage()

  return (
    <footer className={`${styles.footer} container`}>
      <p>
        © {year} · {t.footer.credits}
      </p>
      <a href="#home" className={styles.top}>
        {t.footer.top}
        <Icon name="arrowUp" size={14} />
      </a>
    </footer>
  )
}
