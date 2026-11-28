import { BentoCard } from '@/components/common/BentoCard.jsx'
import { Section } from '@/components/common/Section.jsx'
import { results } from '@/data/portfolio.js'
import { useLanguage } from '@/i18n/LanguageContext.js'
import { localize } from '@/lib/content.js'
import styles from './Results.module.css'

export function Results() {
  const { lang, t } = useLanguage()

  const slots = results.map((slot) => ({
    ...slot,
    value: localize(slot.value, lang),
    label: localize(slot.label, lang),
  }))
  // En producción solo los completos; sin ninguno, la sección no existe.
  const visible = import.meta.env.DEV ? slots : slots.filter((slot) => slot.value && slot.label)
  if (visible.length === 0) return null

  return (
    <Section id="results" eyebrow={t.results.eyebrow} title={t.results.title}>
      <div className={styles.grid}>
        {visible.map(({ id, kind, value, label }) => (
          <BentoCard key={id}>
            {value && label ? (
              <figure>
                {kind === 'quote' ? (
                  <blockquote className={styles.quote}>“{value}”</blockquote>
                ) : (
                  <p className={styles.value}>{value}</p>
                )}
                <figcaption className={styles.label}>{label}</figcaption>
              </figure>
            ) : (
              <p className={styles.pending}>{t.dev.pending}</p>
            )}
          </BentoCard>
        ))}
      </div>
    </Section>
  )
}
