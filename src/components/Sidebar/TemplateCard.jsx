import styles from './TemplateCard.module.css'
import { TINT_COLORS } from '../../data/tintColors.js'

export default function TemplateCard({ template, index, active, onSelect }) {
  return (
    <button
      className={`${styles.card} ${active ? styles.active : ''}`}
      onClick={() => onSelect(template)}
      aria-pressed={active}
    >
      <span className={styles.index} style={{ color: TINT_COLORS[template.tint] }}>
        {String(index + 1).padStart(2, '0')}
      </span>
      <span className={styles.copy}>
        <span className={styles.name}>{template.name}</span>
        <span className={styles.tagline}>{template.tagline}</span>
      </span>
    </button>
  )
}
