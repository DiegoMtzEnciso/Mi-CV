import { useState } from 'react'
import { BentoCard } from '@/components/common/BentoCard.jsx'
import { Section } from '@/components/common/Section.jsx'
import sectionStyles from '@/components/common/Section.module.css'
import { TagList } from '@/components/common/TagList.jsx'
import { GlassSegmentedControl, GlassSegmentedControlItem } from '@/components/glassyui/glass-segmented-control'
import { aiTools, stackGroups, stackLevels } from '@/data/portfolio.js'
import { useLanguage } from '@/i18n/LanguageContext.js'
import styles from './Stack.module.css'

const filters = ['all', ...stackGroups.map(({ id }) => id)]

/** Agrupa por nivel en orden; lo que no tiene nivel válido va al final como 'pending'. */
function byLevel(items) {
  return [...stackLevels, 'pending']
    .map((level) => ({
      level,
      names: items
        .filter((item) => (stackLevels.includes(item.level) ? item.level : 'pending') === level)
        .map((item) => item.name),
    }))
    .filter(({ names }) => names.length > 0)
}

function Levels({ items }) {
  const { t } = useLanguage()

  return byLevel(items).map(({ level, names }) => {
    // En producción lo no clasificado se muestra sin encabezado.
    const heading = level === 'pending' ? import.meta.env.DEV && t.dev.pendingLevel : t.stack.levels[level]
    return (
      <div key={level} className={styles.level} data-level={level}>
        {heading && <h4 className={styles.levelTitle}>{heading}</h4>}
        <TagList items={names} label={heading || undefined} />
      </div>
    )
  })
}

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
            <Levels items={items} />
          </BentoCard>
        ))}
      </div>

      <p className={styles.ai}>
        {t.stack.aiLabel}: {aiTools.join(', ')}.
      </p>
    </Section>
  )
}
