import { ChevronDown } from 'lucide-react'
import styles from './SelectField.module.css'

export default function SelectField({ label, hint, value, options, onChange }) {
  return (
    <label className={styles.field}>
      <span className={styles.labelBlock}>
        <span className={styles.label}>{label}</span>
        {hint && <span className={styles.hint}>{hint}</span>}
      </span>
      <span className={styles.selectWrap}>
        <select
          className={styles.select}
          value={value}
          onChange={(e) => onChange(e.target.value)}
        >
          {options.map((opt) => (
            <option key={opt.id} value={opt.id}>
              {opt.label}
            </option>
          ))}
        </select>
        <ChevronDown size={16} className={styles.chevron} aria-hidden="true" />
      </span>
    </label>
  )
}
