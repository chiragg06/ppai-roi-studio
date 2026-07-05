import styles from './TemplateList.module.css'
import TemplateCard from './TemplateCard.jsx'
import { TEMPLATES } from '../../data/templates.js'

export default function TemplateList({ activeTemplateId, onSelectTemplate }) {
  return (
    <nav className={styles.list} aria-label="Campaign templates">
      {TEMPLATES.map((template, index) => (
        <TemplateCard
          key={template.id}
          template={template}
          index={index}
          active={template.id === activeTemplateId}
          onSelect={onSelectTemplate}
        />
      ))}
    </nav>
  )
}
