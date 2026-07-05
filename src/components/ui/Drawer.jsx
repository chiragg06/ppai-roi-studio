import { useEffect } from 'react'
import { X } from 'lucide-react'
import styles from './Drawer.module.css'

/**
 * Mobile slide-over that hosts the template sidebar below 1024px.
 */
export default function Drawer({ open, onClose, label, children }) {
  useEffect(() => {
    if (!open) return
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  if (!open) return null

  return (
    <div className={`${styles.overlay} no-print`}>
      <button className={styles.backdrop} aria-label="Close menu" onClick={onClose} />
      <div className={styles.panel} role="dialog" aria-modal="true" aria-label={label}>
        <button className={styles.close} aria-label="Close menu" onClick={onClose}>
          <X size={20} />
        </button>
        {children}
      </div>
    </div>
  )
}
