import { Icon } from '@/components/common/Icon.jsx'
import { GlassDock, GlassDockItem, GlassDockSeparator } from '@/components/glassyui/glass-dock'
import { GlassTooltip, GlassTooltipContent, GlassTooltipTrigger } from '@/components/glassyui/glass-tooltip'
import { dockSections } from '@/data/profile.js'
import { useActiveSection } from '@/hooks/useActiveSection.js'
import { useHideOnScroll } from '@/hooks/useHideOnScroll.js'
import { useThemeToggle } from '@/hooks/useThemeToggle.js'
import { useLanguage } from '@/i18n/LanguageContext.js'
import styles from './AppDock.module.css'

const sectionIds = dockSections.map(({ id }) => id)

function WithTooltip({ label, children }) {
  return (
    <GlassTooltip>
      <GlassTooltipTrigger asChild>{children}</GlassTooltipTrigger>
      <GlassTooltipContent sideOffset={16}>{label}</GlassTooltipContent>
    </GlassTooltip>
  )
}

export function AppDock() {
  const { t } = useLanguage()
  const active = useActiveSection(sectionIds)
  const hidden = useHideOnScroll()
  const { theme, toggleTheme } = useThemeToggle()
  const themeLabel = theme === 'dark' ? t.theme.toLight : t.theme.toDark

  return (
    <nav className={styles.wrapper} data-hidden={hidden} aria-label={t.a11y.dock}>
      <GlassDock className={styles.dock}>
        {dockSections.map(({ id, icon }) => (
          <WithTooltip key={id} label={t.nav[id]}>
            <GlassDockItem asChild label={t.nav[id]} active={active === id} className={styles.item}>
              <a href={`#${id}`} aria-current={active === id ? 'location' : undefined}>
                <Icon name={icon} />
              </a>
            </GlassDockItem>
          </WithTooltip>
        ))}
        <GlassDockSeparator />
        <WithTooltip label={themeLabel}>
          <GlassDockItem label={themeLabel} onClick={toggleTheme} className={styles.item}>
            <span className={styles.themeIcons}>
              <span className={theme === 'dark' ? '' : styles.off}>
                <Icon name="sun" />
              </span>
              <span className={theme === 'dark' ? styles.off : ''}>
                <Icon name="moon" />
              </span>
            </span>
          </GlassDockItem>
        </WithTooltip>
      </GlassDock>
    </nav>
  )
}
