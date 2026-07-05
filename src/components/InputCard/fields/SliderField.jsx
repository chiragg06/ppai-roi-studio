import styles from './SliderField.module.css'

/**
 * Slider + editable number in one control. Drag for speed, type for precision.
 */
export default function SliderField({
  label,
  hint,
  value,
  min,
  max,
  step = 1,
  prefix = '',
  suffix = '',
  onChange,
}) {
  const clamp = (n) => Math.min(Math.max(n, min), max)

  const handleNumberChange = (e) => {
    const n = Number(e.target.value)
    if (!Number.isNaN(n)) onChange(clamp(n))
  }

  const percent = ((value - min) / (max - min)) * 100

  return (
    <label className={styles.field}>
      <span className={styles.head}>
        <span className={styles.labelBlock}>
          <span className={styles.label}>{label}</span>
          {hint && <span className={styles.hint}>{hint}</span>}
        </span>
        <span className={styles.valueBox}>
          {prefix && <span className={styles.affix}>{prefix}</span>}
          <input
            className={styles.number}
            type="number"
            inputMode="numeric"
            value={value}
            min={min}
            max={max}
            step={step}
            onChange={handleNumberChange}
          />
          {suffix && <span className={styles.affix}>{suffix}</span>}
        </span>
      </span>
      <input
        className={styles.slider}
        type="range"
        value={value}
        min={min}
        max={max}
        step={step}
        onChange={(e) => onChange(Number(e.target.value))}
        style={{ '--fill': `${percent}%` }}
        aria-label={label}
      />
    </label>
  )
}
