import { useState } from 'react'
import { BentoCard } from '@/components/common/BentoCard.jsx'
import { Section } from '@/components/common/Section.jsx'
import sectionStyles from '@/components/common/Section.module.css'
import { TagList } from '@/components/common/TagList.jsx'
import { GlassSegmentedControl, GlassSegmentedControlItem } from '@/components/glassyui/glass-segmented-control'
import { skillFilters, skillGroups } from '@/data/skills.js'
import { useLanguage } from '@/i18n/LanguageContext.js'
import styles from './Stack.module.css'

export function Stack() {
  const { lang, t } = useLanguage()
  const [filter, setFilter] = useState(skillFilters[0].id)

  const selected = skillFilters.find(({ id }) => id === filter)
  const visible = selected.groups
    ? skillGroups.filter(({ id }) => selected.groups.includes(id))
    : skillGroups

  return (
    <Section id="stack" eyebrow={t.stack.eyebrow} title={t.stack.title}>
      <div className={styles.filter}>
        <GlassSegmentedControl
          className={styles.control}
          value={filter}
          onValueChange={setFilter}
          aria-label={t.stack.filterLabel}
        >
          {skillFilters.map(({ id }) => (
            <GlassSegmentedControlItem key={id} value={id}>
              {t.stack.filters[id]}
            </GlassSegmentedControlItem>
          ))}
        </GlassSegmentedControl>
      </div>

      <div className="bento">
        {visible.map(({ id, span, items }) => (
          // La clave incluye el filtro para repetir la entrada escalonada al cambiarlo.
          <BentoCard key={`${filter}-${id}`} role="article" className={`span-${selected.span ?? span}`}>
            <h3 className={sectionStyles.label}>{t.stack.groups[id]}</h3>
            <TagList items={items.map((item) => (typeof item === 'string' ? item : item[lang]))} />
          </BentoCard>
        ))}
      </div>
    </Section>
  )
}
