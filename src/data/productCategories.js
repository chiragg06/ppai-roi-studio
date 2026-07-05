/**
 * Promotional product categories.
 *
 * `avgUnitCost`: typical spend per unit in USD.
 * `impressionsPerMonth`: suggested monthly impressions one item generates
 * (used to pre-fill the slider when the category changes).
 *
 * ASSUMPTION: figures are loosely derived from ASI/PPAI impression studies
 * (e.g. bags and apparel are seen far more often than desk items) and
 * should be tuned against the reference app.
 */
export const PRODUCT_CATEGORIES = [
  { id: 'drinkware', label: 'Drinkware', avgUnitCost: 8, impressionsPerMonth: 95 },
  { id: 'apparel', label: 'Apparel & T-Shirts', avgUnitCost: 10, impressionsPerMonth: 240 },
  { id: 'bags', label: 'Bags & Totes', avgUnitCost: 6, impressionsPerMonth: 275 },
  { id: 'tech', label: 'Tech Accessories', avgUnitCost: 15, impressionsPerMonth: 85 },
  { id: 'writing', label: 'Writing Instruments', avgUnitCost: 2, impressionsPerMonth: 60 },
  { id: 'desk', label: 'Desk & Office', avgUnitCost: 5, impressionsPerMonth: 120 },
]

export function getCategory(id) {
  return PRODUCT_CATEGORIES.find((c) => c.id === id) ?? PRODUCT_CATEGORIES[0]
}
