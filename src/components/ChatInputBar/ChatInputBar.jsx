import { useState } from 'react'
import { ArrowUp, X, Flame, Shield, TrendingUp, FileBarChart } from 'lucide-react'
import styles from './ChatInputBar.module.css'

/**
 * Chat-style footer. Quick-action chips run deterministic client-side
 * actions; free-typed questions get a friendly "coming soon" reply
 * (no LLM wired up yet).
 */
export default function ChatInputBar({
  hasInteracted,
  scenario,
  assistantNote,
  onDismissNote,
  onQuickAction,
  onSubmit,
}) {
  const [text, setText] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!text.trim()) return
    onSubmit(text.trim())
    setText('')
  }

  const chips = [
    scenario === 'aggressive'
      ? { action: 'conservative', label: 'Make it conservative', Icon: Shield }
      : { action: 'aggressive', label: 'Make it aggressive', Icon: Flame },
    { action: 'double-budget', label: 'Double my budget', Icon: TrendingUp },
    { action: 'report', label: 'Show my report', Icon: FileBarChart },
  ]

  return (
    <div className={`${styles.bar} no-print`}>
      {assistantNote && (
        <div className={styles.note} role="status">
          <span>{assistantNote}</span>
          <button className={styles.noteClose} aria-label="Dismiss" onClick={onDismissNote}>
            <X size={14} />
          </button>
        </div>
      )}

      {hasInteracted && (
        <div className={styles.chips}>
          {chips.map(({ action, label, Icon }) => (
            <button key={action} className={styles.chip} onClick={() => onQuickAction(action)}>
              <Icon size={14} />
              {label}
            </button>
          ))}
        </div>
      )}

      <form className={styles.inputShell} onSubmit={handleSubmit}>
        <input
          className={styles.input}
          type="text"
          value={text}
          placeholder="Ask a question about your campaign"
          onChange={(e) => setText(e.target.value)}
        />
        <button
          className={styles.send}
          type="submit"
          aria-label="Send"
          disabled={!text.trim()}
        >
          <ArrowUp size={21} />
        </button>
      </form>
    </div>
  )
}
