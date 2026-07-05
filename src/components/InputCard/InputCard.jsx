import styles from './InputCard.module.css'
import SliderField from './fields/SliderField.jsx'
import SelectField from './fields/SelectField.jsx'
import { PRODUCT_CATEGORIES } from '../../data/productCategories.js'
import { INDUSTRIES } from '../../data/industries.js'

const SCENARIOS = [
  { id: 'conservative', label: 'Conservative' },
  { id: 'average', label: 'Average' },
  { id: 'aggressive', label: 'Aggressive' },
]

export default function InputCard({ calcState, onFieldChange }) {
  return (
    <section className={`${styles.card} no-print`} aria-label="Campaign inputs">
      <h2 className={styles.title}>Your campaign</h2>

      <div className={styles.grid}>
        <SliderField
          label="Budget"
          hint="Total spend for this campaign"
          prefix="$"
          value={calcState.budget}
          min={500}
          max={100000}
          step={250}
          onChange={(v) => onFieldChange('budget', v)}
        />
        <SliderField
          label="Quantity"
          hint="How many items you will hand out"
          suffix="items"
          value={calcState.quantity}
          min={50}
          max={10000}
          step={50}
          onChange={(v) => onFieldChange('quantity', v)}
        />
        <SelectField
          label="Product category"
          hint="What you are giving away"
          value={calcState.categoryId}
          options={PRODUCT_CATEGORIES}
          onChange={(v) => onFieldChange('categoryId', v)}
        />
        <SelectField
          label="Your industry"
          hint="Used to adjust brand recall"
          value={calcState.industryId}
          options={INDUSTRIES}
          onChange={(v) => onFieldChange('industryId', v)}
        />
        <SliderField
          label="Item lifespan"
          hint="How long people keep the item"
          suffix="months"
          value={calcState.lifespanMonths}
          min={1}
          max={36}
          onChange={(v) => onFieldChange('lifespanMonths', v)}
        />
        <SliderField
          label="Views per month"
          hint="How many times one item is seen each month"
          value={calcState.impressionsPerMonth}
          min={10}
          max={500}
          step={5}
          onChange={(v) => onFieldChange('impressionsPerMonth', v)}
        />
      </div>

      <div className={styles.scenarioRow} role="radiogroup" aria-label="Scenario">
        <div className={styles.scenarioText}>
          <span className={styles.scenarioLabel}>Scenario</span>
          <span className={styles.scenarioHint}>How optimistic the estimate is</span>
        </div>
        <div className={styles.segmented}>
          {SCENARIOS.map((s) => (
            <button
              key={s.id}
              role="radio"
              aria-checked={calcState.scenario === s.id}
              className={`${styles.segment} ${calcState.scenario === s.id ? styles.segmentActive : ''}`}
              onClick={() => onFieldChange('scenario', s.id)}
            >
              {s.label}
            </button>
          ))}
        </div>
      </div>
    </section>
  )
}
