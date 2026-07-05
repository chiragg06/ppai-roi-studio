import { useState } from 'react'
import { ChevronDown, Wand2 } from 'lucide-react'
import styles from './Sidebar.module.css'
import TemplateList from './TemplateList.jsx'
import PpaiLogo from '../ui/PpaiLogo.jsx'

export default function Sidebar({ activeTemplateId, isCustomActive, onSelectTemplate, onStartCustom }) {
  const [templatesOpen, setTemplatesOpen] = useState(true)

  return (
    <aside className={styles.sidebar}>
      <div className={styles.brand}>
        <PpaiLogo height={22} className={styles.logo} />
        <div className={styles.brandText}>
          <span className={styles.brandName}>ROI Studio</span>
          <span className={styles.brandTag}>Promo campaign calculator</span>
        </div>
      </div>

      <div className={styles.templatesSection}>
        <button
          className={styles.sectionHead}
          onClick={() => setTemplatesOpen((open) => !open)}
          aria-expanded={templatesOpen}
        >
          <span className={styles.sectionText}>
            <span className={styles.sectionTitle}>Templates</span>
            <span className={styles.sectionHint}>
              Start from a campaign like yours, then adjust the numbers to fit.
            </span>
          </span>
          <ChevronDown size={16} className={styles.chevron} data-open={templatesOpen} />
        </button>

        <div className={styles.collapse} data-open={templatesOpen}>
          <div className={styles.collapseInner}>
            <TemplateList activeTemplateId={activeTemplateId} onSelectTemplate={onSelectTemplate} />
          </div>
        </div>
      </div>

      <button
        className={`${styles.customButton} ${isCustomActive ? styles.customActive : ''}`}
        onClick={onStartCustom}
      >
        <span className={styles.customIcon}>
          <Wand2 size={16} strokeWidth={2} />
        </span>
        Start from scratch
      </button>
    </aside>
  )
}
