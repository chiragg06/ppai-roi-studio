import styles from './Conversation.module.css'
import WelcomeState from './WelcomeState.jsx'
import InputCard from '../InputCard/InputCard.jsx'
import LivePreview from '../LivePreview/LivePreview.jsx'
import ReportView from '../Report/ReportView.jsx'
import { TEMPLATES, getTemplate } from '../../data/templates.js'
import { TINT_COLORS } from '../../data/tintColors.js'

export default function Conversation({
  hasInteracted,
  calcState,
  results,
  activeTemplateId,
  reportOpen,
  onSelectTemplateId,
  onStartCustom,
  onFieldChange,
  onOpenReport,
  onCloseReport,
  onDownloadReport,
  onOpenMenu,
}) {
  if (!hasInteracted) {
    return (
      <div className={`${styles.column} ${styles.centeredColumn}`}>
        <WelcomeState onSelectTemplateId={onSelectTemplateId} onStartCustom={onStartCustom} />
      </div>
    )
  }

  const template = getTemplate(activeTemplateId)
  const templateIndex = template ? TEMPLATES.findIndex((t) => t.id === template.id) : -1

  return (
    <div className={styles.column}>
      <div className={`${styles.activeRow} no-print`}>
        {template && (
          <span className={styles.activeIndex} style={{ color: TINT_COLORS[template.tint] }}>
            {String(templateIndex + 1).padStart(2, '0')}
          </span>
        )}
        <span className={styles.activeName}>{template ? template.name : 'Custom campaign'}</span>
        <button className={styles.changeButton} onClick={onOpenMenu}>
          Change
        </button>
      </div>

      <InputCard calcState={calcState} onFieldChange={onFieldChange} />

      <LivePreview results={results} onOpenReport={onOpenReport} reportOpen={reportOpen} />

      {reportOpen && (
        <ReportView
          calcState={calcState}
          results={results}
          templateName={template?.name}
          onClose={onCloseReport}
          onDownload={onDownloadReport}
        />
      )}
    </div>
  )
}
