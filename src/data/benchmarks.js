/**
 * Media CPM benchmarks used for the channel-comparison chart and the
 * effective-ROI calculation.
 *
 * All values are industry-plausible planning numbers, not quotes.
 */

// ASSUMPTION: typical US CPM planning benchmarks (2024-ish averages).
export const CHANNEL_CPMS = [
  { id: 'social', label: 'Social Ads', cpm: 7, isPromo: false },
  { id: 'digital', label: 'Digital Display', cpm: 9, isPromo: false },
  { id: 'print', label: 'Print / Magazine', cpm: 25, isPromo: false },
]

// ASSUMPTION: CPM used to price the "equivalent media value" of promo
// impressions in the effective-ROI formula. Weighted toward print/direct
// media since a promo product is a physical, kept medium; tune against
// the reference app's outputs.
export const COMPARISON_CPM = 22
