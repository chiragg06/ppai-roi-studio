import { AreaChart, Area, XAxis, YAxis, CartesianGrid, ResponsiveContainer } from 'recharts'
import styles from './charts.module.css'
import { formatCompact } from '../../lib/format.js'

const LINE = '#2563eb'
const FILL = '#e9f0fc'
const INK = '#1a1a1a'

/** See CpmChart.jsx for why this returns a plain array, not a component. */
function chartChildren() {
  return [
    <CartesianGrid key="grid" strokeDasharray="3 3" stroke="rgba(26,26,26,0.1)" vertical={false} />,
    <XAxis
      key="x"
      dataKey="month"
      tickFormatter={(m) => `M${m}`}
      tick={{ fill: INK, fontSize: 12, fontFamily: 'Inter' }}
      axisLine={{ stroke: 'rgba(26,26,26,0.25)' }}
      tickLine={false}
    />,
    <YAxis
      key="y"
      tickFormatter={formatCompact}
      tick={{ fill: INK, fontSize: 12, fontFamily: 'Inter' }}
      axisLine={false}
      tickLine={false}
      width={48}
    />,
    <Area
      key="area"
      type="monotone"
      dataKey="impressions"
      stroke={LINE}
      strokeWidth={2.5}
      fill={FILL}
      fillOpacity={0.9}
      isAnimationActive={false}
      dot={false}
    />,
  ]
}

/**
 * Cumulative impressions per month of the item's life. See CpmChart.jsx
 * for why there are two renders (screen vs. print).
 */
export default function ImpressionsChart({ data }) {
  const margin = { top: 12, right: 12, bottom: 0, left: 8 }

  return (
    <figure className={`${styles.chartCard} print-chart`}>
      <figcaption className={styles.caption}>Impressions over time</figcaption>

      <div className={styles.screenChart}>
        <ResponsiveContainer width="100%" height={240}>
          <AreaChart data={data} margin={margin}>
            {chartChildren()}
          </AreaChart>
        </ResponsiveContainer>
      </div>

      <div className={styles.printChart}>
        <AreaChart width={620} height={240} data={data} margin={margin}>
          {chartChildren()}
        </AreaChart>
      </div>

      <p className={styles.footnote}>Total impressions added up month by month.</p>
    </figure>
  )
}
