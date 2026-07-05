import { useEffect, useMemo, useReducer, useState } from 'react'
import styles from './App.module.css'
import { calculate } from './lib/calculator.js'
import { usePrint } from './lib/usePrint.js'
import { getCategory } from './data/productCategories.js'
import { getTemplate } from './data/templates.js'
import Sidebar from './components/Sidebar/Sidebar.jsx'
import Topbar from './components/Topbar/Topbar.jsx'
import Conversation from './components/Conversation/Conversation.jsx'
import ChatInputBar from './components/ChatInputBar/ChatInputBar.jsx'
import Drawer from './components/ui/Drawer.jsx'

const INITIAL_CALC_STATE = {
  budget: 10000,
  quantity: 500,
  categoryId: 'drinkware',
  industryId: 'technology',
  lifespanMonths: 12,
  impressionsPerMonth: 95,
  scenario: 'average',
}

function calcReducer(state, action) {
  switch (action.type) {
    case 'SET_FIELD': {
      const next = { ...state, [action.field]: action.value }
      // Switching products re-suggests how often that product gets seen.
      if (action.field === 'categoryId') {
        next.impressionsPerMonth = getCategory(action.value).impressionsPerMonth
      }
      return next
    }
    case 'APPLY_TEMPLATE':
      return { ...state, ...action.values }
    case 'RESET':
      return INITIAL_CALC_STATE
    default:
      return state
  }
}

export default function App() {
  const [calcState, dispatch] = useReducer(calcReducer, INITIAL_CALC_STATE)
  const [activeTemplateId, setActiveTemplateId] = useState(null)
  const [hasInteracted, setHasInteracted] = useState(false)
  const [reportOpen, setReportOpen] = useState(false)
  const [drawerOpen, setDrawerOpen] = useState(false)
  const [assistantNote, setAssistantNote] = useState(null)

  const results = useMemo(() => calculate(calcState), [calcState])
  const printReport = usePrint(() => setReportOpen(true))

  const applyTemplate = (template) => {
    dispatch({ type: 'APPLY_TEMPLATE', values: template.values })
    setActiveTemplateId(template.id)
    setHasInteracted(true)
    setDrawerOpen(false)
    setAssistantNote(null)
  }

  const applyTemplateById = (id) => {
    const template = getTemplate(id)
    if (template) applyTemplate(template)
  }

  const startCustom = () => {
    setActiveTemplateId(null)
    setHasInteracted(true)
    setDrawerOpen(false)
    setAssistantNote(null)
  }

  const setField = (field, value) => {
    dispatch({ type: 'SET_FIELD', field, value })
    setHasInteracted(true)
  }

  const reset = () => {
    dispatch({ type: 'RESET' })
    setActiveTemplateId(null)
    setHasInteracted(false)
    setReportOpen(false)
    setAssistantNote(null)
  }

  const runQuickAction = (action) => {
    setAssistantNote(null)
    switch (action) {
      case 'aggressive':
        setField('scenario', 'aggressive')
        break
      case 'conservative':
        setField('scenario', 'conservative')
        break
      case 'double-budget':
        setField('budget', Math.min(calcState.budget * 2, 100000))
        break
      case 'report':
        setReportOpen(true)
        break
      default:
        break
    }
  }

  const handleChatSubmit = () => {
    setAssistantNote(
      'AI answers are coming soon. For now, use the quick actions below to change your campaign.'
    )
  }

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key !== 'Escape') return
      if (reportOpen) setReportOpen(false)
      else if (drawerOpen) setDrawerOpen(false)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [reportOpen, drawerOpen])

  return (
    <div className={`${styles.app} app-shell`}>
      <div className={`${styles.sidebarRail} no-print`}>
        <Sidebar
          activeTemplateId={activeTemplateId}
          isCustomActive={hasInteracted && !activeTemplateId}
          onSelectTemplate={applyTemplate}
          onStartCustom={startCustom}
        />
      </div>

      <Drawer open={drawerOpen} onClose={() => setDrawerOpen(false)} label="Campaign templates">
        <Sidebar
          activeTemplateId={activeTemplateId}
          isCustomActive={hasInteracted && !activeTemplateId}
          onSelectTemplate={applyTemplate}
          onStartCustom={startCustom}
        />
      </Drawer>

      <div className={`${styles.main} main-col`}>
        <Topbar
          onOpenMenu={() => setDrawerOpen(true)}
          onReset={reset}
          showReset={hasInteracted}
        />

        <main className={`${styles.scroll} conversation-scroll`}>
          <Conversation
            hasInteracted={hasInteracted}
            calcState={calcState}
            results={results}
            activeTemplateId={activeTemplateId}
            reportOpen={reportOpen}
            onSelectTemplateId={applyTemplateById}
            onStartCustom={startCustom}
            onFieldChange={setField}
            onOpenReport={() => setReportOpen(true)}
            onCloseReport={() => setReportOpen(false)}
            onDownloadReport={printReport}
            onOpenMenu={() => setDrawerOpen(true)}
          />
        </main>

        <ChatInputBar
          hasInteracted={hasInteracted}
          scenario={calcState.scenario}
          assistantNote={assistantNote}
          onDismissNote={() => setAssistantNote(null)}
          onQuickAction={runQuickAction}
          onSubmit={handleChatSubmit}
        />
      </div>
    </div>
  )
}
