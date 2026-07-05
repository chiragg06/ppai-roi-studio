import { FileBarChart } from 'lucide-react'
import styles from './LivePreview.module.css'
import MetricTile from './MetricTile.jsx'
import {
  formatCompact,
  formatCurrency,
  formatSmallCurrency,
  formatPercent,
  formatSignedPercent,
} from '../../lib/format.js'

export default function LivePreview({ results, onOpenReport, reportOpen }) {
  return (
    <section className={`${styles.preview} no-print`} aria-label="Live results" aria-live="polite">
      <div className={styles.grid}>
        <MetricTile
          label="Total impressions"
          value={results.totalImpressions}
          format={formatCompact}
          hint="over the item's lifespan"
        />
        <MetricTile
          label="Promo CPM"
          value={results.promoCPM}
          format={formatCurrency}
          hint="cost per 1,000 impressions"
        />
        <MetricTile
          label="Cost / impression"
          value={results.costPerImpression}
          format={formatSmallCurrency}
        />
        <MetricTile
          label="Brand recall"
          value={results.brandRecall}
          format={formatPercent}
          hint="people who remember your brand"
        />
        <MetricTile
          label="Effective ROI"
          value={results.effectiveROI}
          format={formatSignedPercent}
          hint="compared to buying ads"
          highlight
        />
        <MetricTile
          label="Media value"
          value={results.mediaValue}
          format={formatCurrency}
          hint="what the same reach costs in ads"
        />
      </div>

      {!reportOpen && (
        <button className={styles.cta} onClick={onOpenReport}>
          <FileBarChart size={18} />
          Get Report
        </button>
      )}
    </section>
  )
}
