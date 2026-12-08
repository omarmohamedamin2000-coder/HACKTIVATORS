import { motion } from 'motion/react'

type Props = { eyebrow: string; title: string; description?: string; centered?: boolean }
export default function SectionHeading({ eyebrow, title, description, centered = false }: Props) {
  return (
    <motion.div className={`section-heading ${centered ? 'is-centered' : ''}`} initial={{ opacity: 0, y: 22 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.2 }} transition={{ duration: 0.65, ease: 'easeOut' }}>
      <span className="eyebrow"><i />{eyebrow}</span>
      <h2>{title}</h2>
      {description && <p>{description}</p>}
    </motion.div>
  )
}
