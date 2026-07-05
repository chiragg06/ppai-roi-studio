/**
 * Buyer industries. `recallMultiplier` nudges the brand-recall curve.
 * ASSUMPTION: audiences in consumer-facing industries encounter more promo
 * products, so each individual item is slightly less memorable.
 */
export const INDUSTRIES = [
  { id: 'technology', label: 'Technology', recallMultiplier: 1.05 },
  { id: 'healthcare', label: 'Healthcare', recallMultiplier: 1.0 },
  { id: 'finance', label: 'Finance & Insurance', recallMultiplier: 1.1 },
  { id: 'education', label: 'Education', recallMultiplier: 1.0 },
  { id: 'retail', label: 'Retail & Consumer', recallMultiplier: 0.9 },
  { id: 'manufacturing', label: 'Manufacturing', recallMultiplier: 1.05 },
  { id: 'hospitality', label: 'Hospitality & Events', recallMultiplier: 0.95 },
  { id: 'nonprofit', label: 'Nonprofit', recallMultiplier: 1.15 },
]

export function getIndustry(id) {
  return INDUSTRIES.find((i) => i.id === id) ?? INDUSTRIES[0]
}
