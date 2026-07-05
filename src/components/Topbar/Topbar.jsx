import { Menu, RotateCcw } from 'lucide-react'
import styles from './Topbar.module.css'
import PpaiLogo from '../ui/PpaiLogo.jsx'

export default function Topbar({ onOpenMenu, onReset, showReset }) {
  return (
    <header className={`${styles.topbar} no-print`}>
      <button className={styles.menuButton} aria-label="Open campaign templates" onClick={onOpenMenu}>
        <Menu size={22} />
      </button>

      <div className={styles.mobileBrand}>
        <span className={styles.logoChip}>
          <PpaiLogo height={11} />
        </span>
        <span className={styles.brandName}>ROI Studio</span>
      </div>

      <div className={styles.desktopTitle}>
        <span className={styles.title}>Marketing ROI Calculator</span>
        <span className={styles.subtitle}>Live reach, cost, and ROI for promo campaigns.</span>
      </div>

      {showReset && (
        <button className={styles.reset} onClick={onReset}>
          <RotateCcw size={15} />
          Start over
        </button>
      )}
    </header>
  )
}
