import styles from './MetricTile.module.css'
import { useCountUp } from '../../hooks/useCountUp.js'

export default function MetricTile({ label, value, format, hint, highlight = false }) {
  const display = useCountUp(value)

  return (
    <div className={`${styles.tile} ${highlight ? styles.highlight : ''}`}>
      <span className={styles.label}>{label}</span>
      <span className={styles.value}>{format(display)}</span>
      {hint && <span className={styles.hint}>{hint}</span>}
    </div>
  )
}
