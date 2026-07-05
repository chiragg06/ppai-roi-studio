import styles from './Badge.module.css'

export default function Badge({ children, tone = 'soft' }) {
  return <span className={`${styles.badge} ${styles[tone] ?? ''}`}>{children}</span>
}
