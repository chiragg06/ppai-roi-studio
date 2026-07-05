import {
  BarChart,
  Bar,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  LabelList,
  ResponsiveContainer,
} from 'recharts'
import styles from './charts.module.css'
import { formatCurrency } from '../../lib/format.js'

// Chart colors are literal hex (from tokens.css) because CSS variables
// don't resolve inside SVG presentation attributes, and print needs
// exact color.
const PROMO_FILL = '#2563eb'
const CHANNEL_FILL = '#e9f0fc'
const CHANNEL_STROKE = '#9db4d8'
const INK = '#1a1a1a'

/**
 * Returns the axis/bar elements as a plain array (not a wrapper component)
 * so both BarChart instances below can spread the exact same children.
 * Recharts reads chart type from each direct child's element type, so a
 * wrapper component would hide them from it.
 */
function chartChildren(data) {
  return [
    <CartesianGrid key="grid" strokeDasharray="3 3" stroke="rgba(26,26,26,0.1)" vertical={false} />,
    <XAxis
      key="x"
      dataKey="label"
      tick={{ fill: INK, fontSize: 12, fontFamily: 'Inter' }}
      axisLine={{ stroke: 'rgba(26,26,26,0.25)' }}
      tickLine={false}
    />,
    <YAxis
      key="y"
      tickFormatter={(v) => `$${v}`}
      tick={{ fill: INK, fontSize: 12, fontFamily: 'Inter' }}
      axisLine={false}
      tickLine={false}
      width={44}
    />,
    <Bar key="bar" dataKey="cpm" radius={[6, 6, 0, 0]} isAnimationActive={false}>
      <LabelList
        dataKey="cpm"
        position="top"
        formatter={(v) => formatCurrency(v)}
        style={{ fill: INK, fontSize: 12, fontWeight: 600, fontFamily: 'Inter' }}
      />
      {data.map((entry) => (
        <Cell
          key={entry.id}
          fill={entry.isPromo ? PROMO_FILL : CHANNEL_FILL}
          stroke={entry.isPromo ? PROMO_FILL : CHANNEL_STROKE}
          strokeWidth={1}
        />
      ))}
    </Bar>,
  ]
}

/**
 * Two renders: on screen ResponsiveContainer keeps axis text at real size
 * as the box shrinks (readable on a phone); ResponsiveContainer measures a
 * 0-height box in print, so print gets a fixed pixel chart instead. Only
 * one is ever visible (see charts.module.css).
 */
export default function CpmChart({ data }) {
  const chartData = data.map((d) => ({ ...d, cpm: Number(d.cpm.toFixed(2)) }))
  const margin = { top: 24, right: 12, bottom: 0, left: 8 }

  return (
    <figure className={`${styles.chartCard} print-chart`}>
      <figcaption className={styles.caption}>
        Cost per 1,000 impressions, compared with other channels
      </figcaption>

      <div className={styles.screenChart}>
        <ResponsiveContainer width="100%" height={240}>
          <BarChart data={chartData} margin={margin}>
            {chartChildren(chartData)}
          </BarChart>
        </ResponsiveContainer>
      </div>

      <div className={styles.printChart}>
        <BarChart width={620} height={240} data={chartData} margin={margin}>
          {chartChildren(chartData)}
        </BarChart>
      </div>

      <p className={styles.footnote}>Lower is better. The blue bar is your campaign.</p>
    </figure>
  )
}
