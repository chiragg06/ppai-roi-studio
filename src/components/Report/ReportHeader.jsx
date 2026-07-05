import { Download, X } from 'lucide-react'
import styles from './ReportHeader.module.css'
import Badge from '../ui/Badge.jsx'
import PpaiLogo from '../ui/PpaiLogo.jsx'

export default function ReportHeader({ templateName, onClose, onDownload }) {
  const today = new Date().toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  })

  return (
    <header className={styles.header}>
      <div className={styles.titleBlock}>
        <div className={styles.titleRow}>
          <span className={styles.logoChip}>
            <PpaiLogo height={11} />
          </span>
          <h2 className={styles.title}>Campaign ROI Report</h2>
        </div>
        <div className={styles.meta}>
          {templateName && <Badge tone="sky">{templateName}</Badge>}
          <Badge tone="soft">{today}</Badge>
        </div>
      </div>

      <div className={`${styles.actions} no-print`}>
        <button className={styles.download} onClick={onDownload}>
          <Download size={16} />
          Download PDF
        </button>
        <button className={styles.close} aria-label="Close report" onClick={onClose}>
          <X size={18} />
        </button>
      </div>
    </header>
  )
}
