import { GlassSegmentedControl, GlassSegmentedControlItem } from '@/components/glassyui/glass-segmented-control'
import { useLanguage } from '@/i18n/LanguageContext.js'

const options = [
  { code: 'es', label: 'ES', name: 'Español' },
  { code: 'en', label: 'EN', name: 'English' },
]

export function LanguageSwitch({ className }) {
  const { lang, t, changeLanguage } = useLanguage()

  return (
    <GlassSegmentedControl
      className={className}
      value={lang}
      onValueChange={changeLanguage}
      aria-label={t.a11y.language}
    >
      {options.map(({ code, label, name }) => (
        <GlassSegmentedControlItem key={code} value={code} lang={code} aria-label={`${label} — ${name}`}>
          {label}
        </GlassSegmentedControlItem>
      ))}
    </GlassSegmentedControl>
  )
}
