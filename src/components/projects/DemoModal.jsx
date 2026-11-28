import { useCallback, useRef, useState } from 'react'
import { Dialog } from 'radix-ui'
import { Icon } from '@/components/common/Icon.jsx'
import { LinkButton } from '@/components/common/LinkButton.jsx'
import { GlassButton } from '@/components/glassyui/glass-button'
import { GlassSegmentedControl, GlassSegmentedControlItem } from '@/components/glassyui/glass-segmented-control'
import { useEmbed } from '@/hooks/useEmbed.js'
import { useLanguage } from '@/i18n/LanguageContext.js'
import actionStyles from '@/components/common/Actions.module.css'
import styles from './DemoModal.module.css'

const deviceWidths = { desktop: 1280, tablet: 768, mobile: 390 }

const initialDevice = () => {
  if (window.innerWidth < 640) return 'mobile'
  return window.innerWidth < 1000 ? 'tablet' : 'desktop'
}

function useSize() {
  const [size, setSize] = useState({ width: 0, height: 0 })
  const ref = useCallback((node) => {
    if (!node) return undefined
    const observer = new ResizeObserver(([entry]) =>
      setSize({ width: entry.contentRect.width, height: entry.contentRect.height }),
    )
    observer.observe(node)
    return () => observer.disconnect()
  }, [])
  return [ref, size]
}

/** El iframe usa el ancho real del dispositivo y se escala para caber en el modal. */
function Frame({ url, title, device, onLoad, loading }) {
  const [ref, { width, height }] = useSize()
  const deviceWidth = device === 'desktop' ? Math.max(deviceWidths.desktop, width) : deviceWidths[device]
  const scale = width ? Math.min(1, width / deviceWidth) : 1

  return (
    <div ref={ref} className={styles.viewport}>
      <div className={styles.device} data-device={device} style={{ width: deviceWidth * scale, height }}>
        <iframe
          src={url}
          title={title}
          className={styles.frame}
          data-loading={loading}
          style={{ width: deviceWidth, height: height / scale, transform: `scale(${scale})` }}
          onLoad={onLoad}
          sandbox="allow-scripts allow-same-origin allow-forms allow-popups allow-popups-to-escape-sandbox"
          referrerPolicy="strict-origin-when-cross-origin"
        />
      </div>
    </div>
  )
}

function Demo({ demo, onClose }) {
  const { t } = useLanguage()
  const { title, url, image, embed } = demo
  const { status, attempt, onLoad, showCapture, retry } = useEmbed(url, embed)
  const [device, setDevice] = useState(initialDevice)
  const closeRef = useRef(null)

  const withName = (text) => text.replace('{title}', title)
  const showFrame = status === 'loading' || status === 'ready'

  return (
    <Dialog.Content
      className={styles.dialog}
      aria-modal="true"
      onOpenAutoFocus={(event) => {
        event.preventDefault()
        closeRef.current?.focus()
      }}
      onCloseAutoFocus={(event) => {
        event.preventDefault()
        demo.opener?.focus()
      }}
    >
      <Dialog.Title className="visually-hidden">{withName(t.demo.title)}</Dialog.Title>
      <Dialog.Description className="visually-hidden">{t.demo.description}</Dialog.Description>

      {/* Barra superior tipo navegador */}
      <div className={styles.bar}>
        <span className={styles.dots} aria-hidden="true">
          <i />
          <i />
          <i />
        </span>
        <span className={styles.address}>{url.replace(/^https?:\/\//, '').replace(/\/$/, '')}</span>
        <a className={styles.barLink} href={url} target="_blank" rel="noopener noreferrer">
          <Icon name="arrowUpRight" size={16} />
          <span>{t.demo.openNewTab}</span>
        </a>
        <button ref={closeRef} type="button" className={styles.close} onClick={onClose} aria-label={t.demo.close}>
          <Icon name="close" size={18} />
        </button>
      </div>

      {showFrame && (
        <div className={styles.tools}>
          <GlassSegmentedControl
            className={styles.devices}
            value={device}
            onValueChange={setDevice}
            aria-label={t.demo.device}
          >
            {Object.keys(deviceWidths).map((id) => (
              <GlassSegmentedControlItem key={id} value={id}>
                {t.demo.devices[id]}
              </GlassSegmentedControlItem>
            ))}
          </GlassSegmentedControl>
          {image && (
            <button type="button" className={styles.textButton} onClick={showCapture}>
              {t.demo.showCapture}
            </button>
          )}
        </div>
      )}

      <div className={styles.stage}>
        {showFrame ? (
          <>
            <Frame
              key={attempt}
              url={url}
              title={withName(t.demo.frameTitle)}
              device={device}
              onLoad={onLoad}
              loading={status === 'loading'}
            />
            {status === 'loading' && (
              <div className={styles.loading} role="status">
                <span className={styles.spinner} aria-hidden="true" />
                {t.demo.loading}
              </div>
            )}
          </>
        ) : (
          <div className={styles.fallback}>
            <p className={styles.reason} role="status">
              {t.demo[status]}
            </p>
            <div className={styles.fallbackActions}>
              <LinkButton href={url} variant="prominent">
                {t.projects.openSite}
                <Icon name="arrowUpRight" size={16} />
              </LinkButton>
              {embed && (
                <GlassButton variant="soft" className={actionStyles.action} onClick={retry}>
                  {t.demo.retry}
                </GlassButton>
              )}
            </div>
            {image && (
              <img
                className={styles.capture}
                src={image}
                alt={withName(t.projects.imageAlt)}
                width="1280"
                height="800"
              />
            )}
          </div>
        )}
      </div>
    </Dialog.Content>
  )
}

/**
 * Modal de demo. `demo` = { title, url, image, embed, opener } o null.
 * El iframe solo existe mientras el modal está abierto (carga perezosa).
 * Radix aporta role="dialog", foco atrapado, cierre con Esc y clic fuera.
 */
export function DemoModal({ demo, onClose }) {
  return (
    <Dialog.Root open={Boolean(demo)} onOpenChange={(open) => !open && onClose()}>
      <Dialog.Portal>
        <Dialog.Overlay className={styles.overlay} />
        {demo && <Demo key={demo.url} demo={demo} onClose={onClose} />}
      </Dialog.Portal>
    </Dialog.Root>
  )
}
