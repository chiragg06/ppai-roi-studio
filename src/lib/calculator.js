import { getCategory } from '../data/productCategories.js'
import { getIndustry } from '../data/industries.js'
import { CHANNEL_CPMS, COMPARISON_CPM } from '../data/benchmarks.js'

/**
 * @typedef {Object} CalcState
 * @property {number} budget            Total campaign budget, USD
 * @property {number} quantity          Units distributed
 * @property {string} categoryId        Product category id
 * @property {string} industryId        Buyer industry id
 * @property {number} lifespanMonths    How long the item stays in use
 * @property {number} impressionsPerMonth  Impressions one item makes per month
 * @property {'conservative'|'average'|'aggressive'} scenario
 */

/**
 * @typedef {Object} CalcResults
 * @property {number} totalImpressions
 * @property {number} costPerImpression  USD per single impression
 * @property {number} promoCPM           USD per 1,000 impressions
 * @property {number} costPerUnit        USD per item
 * @property {number} brandRecall        0..1
 * @property {number} effectiveROI       percent, can be negative
 * @property {number} mediaValue         USD value of the same reach bought as ads
 * @property {Array<{id:string,label:string,cpm:number,isPromo:boolean}>} cpmComparison
 * @property {Array<{month:number,impressions:number}>} impressionsOverTime
 */

// ASSUMPTION: scenario multipliers model pessimistic/optimistic usage rates.
const SCENARIO_MULTIPLIERS = {
  conservative: 0.7,
  average: 1.0,
  aggressive: 1.3,
}

/**
 * Pure campaign math: no DOM, no state. Everything the UI shows is
 * derived from calcState through this single function.
 *
 * @param {CalcState} state
 * @returns {CalcResults}
 */
export function calculate(state) {
  const industry = getIndustry(state.industryId)
  const scenarioMult = SCENARIO_MULTIPLIERS[state.scenario] ?? 1.0

  const totalImpressions = Math.round(
    state.quantity * state.impressionsPerMonth * state.lifespanMonths * scenarioMult
  )

  // Inputs have min ≥ 1, but guard division defensively anyway.
  const safeImpressions = Math.max(totalImpressions, 1)
  const safeBudget = Math.max(state.budget, 1)
  const safeQuantity = Math.max(state.quantity, 1)

  const costPerImpression = safeBudget / safeImpressions
  const promoCPM = costPerImpression * 1000
  const costPerUnit = safeBudget / safeQuantity

  // ASSUMPTION: brand recall follows a saturating log curve on how many
  // times one recipient is exposed over the item's life, nudged by
  // industry, clamped to a believable ceiling of 95%.
  const exposurePerRecipient = state.impressionsPerMonth * state.lifespanMonths * scenarioMult
  const rawRecall = 0.4 + 0.12 * Math.log1p(exposurePerRecipient / 100)
  const brandRecall = Math.min(rawRecall * industry.recallMultiplier, 0.95)

  // "What would this reach cost as paid media, vs what you spent?"
  const mediaValue = (totalImpressions / 1000) * COMPARISON_CPM
  const effectiveROI = ((mediaValue - safeBudget) / safeBudget) * 100

  const cpmComparison = [
    { id: 'promo', label: 'Promo Products', cpm: promoCPM, isPromo: true },
    ...CHANNEL_CPMS,
  ].sort((a, b) => a.cpm - b.cpm)

  const monthlyImpressions = state.quantity * state.impressionsPerMonth * scenarioMult
  const impressionsOverTime = Array.from({ length: state.lifespanMonths }, (_, i) => ({
    month: i + 1,
    impressions: Math.round(monthlyImpressions * (i + 1)),
  }))

  return {
    totalImpressions,
    costPerImpression,
    promoCPM,
    costPerUnit,
    brandRecall,
    effectiveROI,
    mediaValue,
    cpmComparison,
    impressionsOverTime,
  }
}
