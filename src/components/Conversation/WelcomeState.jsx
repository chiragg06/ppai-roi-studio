import styles from './WelcomeState.module.css'
import PpaiLogo from '../ui/PpaiLogo.jsx'
import { TEMPLATES } from '../../data/templates.js'
import { TINT_COLORS } from '../../data/tintColors.js'

export default function WelcomeState({ onSelectTemplateId, onStartCustom }) {
  return (
    <section className={styles.welcome}>
      <span className={styles.badge}>
        <PpaiLogo height={10} />
        ROI Studio
      </span>

      <h1 className={styles.headline}>
        What is your promo campaign <em className={styles.mark}>for?</em>
      </h1>
      <p className={styles.lede}>Choose a template below, or start from scratch.</p>

      <div className={styles.quickGrid}>
        {TEMPLATES.map((template, index) => (
          <button
            key={template.id}
            className={styles.quickCard}
            onClick={() => onSelectTemplateId(template.id)}
          >
            <span className={styles.quickIndex} style={{ color: TINT_COLORS[template.tint] }}>
              {String(index + 1).padStart(2, '0')}
            </span>
            {template.name}
          </button>
        ))}
      </div>

      <button className={styles.customLink} onClick={onStartCustom}>
        Start from scratch instead
      </button>
    </section>
  )
}
