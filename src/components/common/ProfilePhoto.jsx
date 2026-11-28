import { useState } from 'react'
import { profile } from '@/data/profile.js'
import { useLanguage } from '@/i18n/LanguageContext.js'
import styles from './ProfilePhoto.module.css'

const initials = profile.name
  .split(' ')
  .map((word) => word[0])
  .join('')

/** public/avatar.jpg si existe; si no (o si falla), un marcador con las iniciales. */
export function ProfilePhoto() {
  const { t } = useLanguage()
  const [failed, setFailed] = useState(false)

  if (profile.avatar && !failed) {
    return (
      <img
        src={profile.avatar}
        alt={t.about.photoAlt}
        width="112"
        height="112"
        loading="lazy"
        decoding="async"
        className={styles.photo}
        onError={() => setFailed(true)}
      />
    )
  }

  return (
    <span role="img" aria-label={t.about.photoPending} className={`${styles.photo} ${styles.placeholder}`}>
      <span aria-hidden="true">{initials}</span>
    </span>
  )
}
