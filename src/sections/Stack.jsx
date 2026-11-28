import { useState } from 'react'
import { BentoCard } from '@/components/common/BentoCard.jsx'
import { Section } from '@/components/common/Section.jsx'
import sectionStyles from '@/components/common/Section.module.css'
import { TagList } from '@/components/common/TagList.jsx'
import { GlassSegmentedControl, GlassSegmentedControlItem } from '@/components/glassyui/glass-segmented-control'
import { aiTools, stackGroups } from '@/data/portfolio.js'
import { useLanguage } from '@/i18n/LanguageContext.js'
import styles from './Stack.module.css'

const filters = ['all', ...stackGroups.map(({ id }) => id)]

export function Stack() {
  const { t } = useLanguage()
  const [filter, setFilter] = useState('all')

  const visible = filter === 'all' ? stackGroups : stackGroups.filter(({ id }) => id === filter)

  return (
    <Section id="stack" eyebrow={t.stack.eyebrow} title={t.stack.title}>
      <div className={styles.filter}>
        <GlassSegmentedControl
          className={styles.control}
          value={filter}
          onValueChange={setFilter}
          aria-label={t.stack.filterLabel}
        >
          {filters.map((id) => (
            <GlassSegmentedControlItem key={id} value={id}>
              {t.stack.filters[id]}
            </GlassSegmentedControlItem>
          ))}
        </GlassSegmentedControl>
      </div>

      <div className="bento">
        {visible.map(({ id, span, items }) => (
          // La clave incluye el filtro para repetir la entrada escalonada al cambiarlo.
          <BentoCard key={`${filter}-${id}`} role="article" className={`span-${filter === 'all' ? span : 12}`}>
            <h3 className={sectionStyles.label}>{t.stack.groups[id]}</h3>
            <TagList items={items} />
          </BentoCard>
        ))}
        <BentoCard className={`${styles.ai} span-12`}>
          <p>
            <strong>{t.stack.aiLabel}:</strong> <span>{aiTools.join(', ')}.</span>
          </p>
        </BentoCard>
      </div>
    </Section>
  )
}
