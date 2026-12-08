import { motion, useReducedMotion } from 'motion/react'
import type { CSSProperties } from 'react'

type Props = {
  eyebrow: string
  title: string
  description?: string
  image?: string
  visualImage?: string
  visualLabel?: string
  visualMeta?: string
  visualFit?: 'cover' | 'contain'
  index?: string
  variant?: 'story' | 'about' | 'activities' | 'events' | 'team' | 'learning' | 'opportunities' | 'join'
}

/** Shared cinematic header for secondary pages. The approved homepage composition is intentionally untouched. */
export default function PageHero({
  eyebrow,
  title,
  description,
  image = '/assets/orbit-launch-wide.webp',
  visualImage = '/assets/hacktivators-emblem.png',
  visualLabel = 'HACKTIVATORS / OFFICIAL COMMUNITY',
  visualMeta = 'A NEW CHAPTER',
  visualFit = 'cover',
  index = '01',
  variant = 'about',
}: Props) {
  const reducedMotion = useReducedMotion()
  const style = { '--page-hero-image': `url("${image}")` } as CSSProperties

  return (
    <section className={`page-hero page-hero--${variant}`} style={style}>
      <div className="page-hero-image" aria-hidden="true" />
      <div className="page-hero-grid" aria-hidden="true" />
      <div className="page-hero-inner container">
        <motion.div
          className="page-hero-copy"
          initial={reducedMotion ? false : { opacity: 0, y: 22, filter: 'blur(7px)' }}
          animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          transition={{ duration: reducedMotion ? 0 : 0.75, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="eyebrow"><i />{eyebrow}</span>
          <h1>{title}</h1>
          {description && <p>{description}</p>}
        </motion.div>
        <motion.aside
          className="page-hero-scene"
          aria-label={visualLabel}
          initial={reducedMotion ? false : { opacity: 0, scale: 0.94, x: 24, filter: 'blur(8px)' }}
          animate={{ opacity: 1, scale: 1, x: 0, filter: 'blur(0px)' }}
          transition={{ duration: reducedMotion ? 0 : 0.95, delay: reducedMotion ? 0 : 0.12, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="page-hero-scene-orbit scene-orbit-one" />
          <span className="page-hero-scene-orbit scene-orbit-two" />
          <figure className={`page-hero-scene-frame fit-${visualFit}`}>
            <img src={visualImage} alt="" />
            <span className="page-hero-scene-shade" />
            <span className="page-hero-scene-code">HVT / {index}</span>
            <span className="page-hero-scene-crosshair" aria-hidden="true">+</span>
          </figure>
          <div className="page-hero-scene-caption">
            <span>{visualMeta}</span>
            <strong>{visualLabel}</strong>
          </div>
          <i className="page-hero-scene-beacon beacon-a" />
          <i className="page-hero-scene-beacon beacon-b" />
        </motion.aside>
      </div>
      <div className="page-hero-bottom container" aria-hidden="true">
        <span>HACKTIVATORS / OFFICIAL COMMUNITY</span>
        <i><b /></i>
        <span>{index} — 09</span>
      </div>
    </section>
  )
}
