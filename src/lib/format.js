const currency0 = new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: 'USD',
  maximumFractionDigits: 0,
})

const currency2 = new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: 'USD',
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
})

const compact = new Intl.NumberFormat('en-US', {
  notation: 'compact',
  maximumFractionDigits: 1,
})

const plain = new Intl.NumberFormat('en-US')

export function formatCurrency(value) {
  return value >= 100 ? currency0.format(value) : currency2.format(value)
}

/** Sub-cent amounts (cost per impression) need extra precision. */
export function formatSmallCurrency(value) {
  if (value < 0.1) {
    return `${(value * 100).toFixed(2)}¢`
  }
  return currency2.format(value)
}

export function formatCompact(value) {
  return compact.format(value)
}

export function formatNumber(value) {
  return plain.format(Math.round(value))
}

export function formatPercent(fraction) {
  return `${Math.round(fraction * 100)}%`
}

export function formatSignedPercent(value) {
  const rounded = Math.round(value)
  return `${rounded > 0 ? '+' : ''}${rounded}%`
}
