import styles from './MetricGrid.module.css'
import {
  formatNumber,
  formatCurrency,
  formatSmallCurrency,
  formatPercent,
  formatSignedPercent,
} from '../../lib/format.js'

/**
 * Static metric grid for the report: no count-up animation, so a print
 * fired right after opening always snapshots final numbers.
 */
export default function MetricGrid({ results }) {
  const metrics = [
    { label: 'Total impressions', value: formatNumber(results.totalImpressions) },
    { label: 'Promo CPM', value: formatCurrency(results.promoCPM) },
    { label: 'Cost per impression', value: formatSmallCurrency(results.costPerImpression) },
    { label: 'Cost per unit', value: formatCurrency(results.costPerUnit) },
    { label: 'Brand recall', value: formatPercent(results.brandRecall) },
    {
      label: 'Effective ROI',
      value: formatSignedPercent(results.effectiveROI),
      highlight: true,
    },
  ]

  return (
    <div className={styles.grid}>
      {metrics.map((m) => (
        <div key={m.label} className={`${styles.tile} ${m.highlight ? styles.highlight : ''}`}>
          <span className={styles.label}>{m.label}</span>
          <span className={styles.value}>{m.value}</span>
        </div>
      ))}
    </div>
  )
}
