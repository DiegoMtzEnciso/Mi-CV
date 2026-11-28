import { useLanguage } from '@/i18n/LanguageContext.js'

export function ExternalLink({ href, children, ...props }) {
  const { t } = useLanguage()
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" {...props}>
      {children}
      <span className="visually-hidden"> {t.a11y.newTab}</span>
    </a>
  )
}
