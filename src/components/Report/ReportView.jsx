import { useEffect } from 'react'
import { createPortal } from 'react-dom'
import styles from './ReportView.module.css'
import ReportHeader from './ReportHeader.jsx'
import MetricGrid from './MetricGrid.jsx'
import CpmChart from './CpmChart.jsx'
import ImpressionsChart from './ImpressionsChart.jsx'
import { getCategory } from '../../data/productCategories.js'
import { getIndustry } from '../../data/industries.js'
import { formatCurrency, formatNumber } from '../../lib/format.js'

const SCENARIO_LABELS = {
  conservative: 'Conservative',
  average: 'Average',
  aggressive: 'Aggressive',
}

/**
 * Opens as an overlay in the same view (no scrolling to find it).
 * The panel itself is the print area for the PDF download.
 *
 * Rendered through a portal straight into <body>: the main column's aurora
 * background needs its own stacking context, which would otherwise trap a
 * position:fixed modal nested inside it behind later flex siblings (the
 * chat bar) that share the same z-index.
 */
export default function ReportView({ calcState, results, templateName, onClose, onDownload }) {
  useEffect(() => {
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = ''
    }
  }, [])

  const inputsSummary = [
    `${formatCurrency(calcState.budget)} budget`,
    `${formatNumber(calcState.quantity)} × ${getCategory(calcState.categoryId).label}`,
    getIndustry(calcState.industryId).label,
    `${calcState.lifespanMonths}-month lifespan`,
    `${calcState.impressionsPerMonth} views/month`,
    `${SCENARIO_LABELS[calcState.scenario]} scenario`,
  ]

  return createPortal(
    <div className={`${styles.overlay} report-overlay`} role="dialog" aria-modal="true" aria-label="Campaign ROI report">
      <div className={`${styles.backdrop} no-print`} aria-hidden="true" onClick={onClose} />

      <section className={`${styles.report} print-area`}>
        <ReportHeader templateName={templateName} onClose={onClose} onDownload={onDownload} />

        <p className={styles.inputsLine}>{inputsSummary.join(' · ')}</p>

        <MetricGrid results={results} />

        <p className={styles.takeaway}>
          Your {formatCurrency(calcState.budget)} buys{' '}
          <strong>{formatNumber(results.totalImpressions)} impressions</strong>. The same reach
          would cost about <strong>{formatCurrency(results.mediaValue)}</strong> in paid media.
        </p>

        <div className={styles.charts}>
          <CpmChart data={results.cpmComparison} />
          <ImpressionsChart data={results.impressionsOverTime} />
        </div>

        <p className={styles.disclaimer}>
          Estimates are based on industry benchmark assumptions. Treat them as planning numbers,
          not a quote.
        </p>
      </section>
    </div>,
    document.body
  )
}
