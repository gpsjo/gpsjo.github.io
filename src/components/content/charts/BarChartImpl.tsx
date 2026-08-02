import {
  Bar,
  BarChart as RBarChart,
  CartesianGrid,
  Legend,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'
import { useChartPalette, type ChartProps } from '../Charts'

export default function BarChartImpl({ data, xKey, series, height = 320, unit = '', domain }: ChartProps) {
  const p = useChartPalette()

  return (
    <ResponsiveContainer width="100%" height={height}>
      <RBarChart data={data} margin={{ top: 8, right: 8, bottom: 4, left: -18 }}>
        <CartesianGrid stroke={p.grid} vertical={false} />
        <XAxis
          dataKey={xKey}
          tick={{ fill: p.axis, fontSize: 11 }}
          axisLine={{ stroke: p.grid }}
          tickLine={false}
          interval={0}
        />
        <YAxis
          tick={{ fill: p.axis, fontSize: 11 }}
          axisLine={false}
          tickLine={false}
          domain={domain}
          tickFormatter={(v) => `${v}${unit}`}
        />
        <Tooltip
          cursor={{ fill: p.grid, opacity: 0.4 }}
          contentStyle={{
            background: p.tooltipBg,
            border: `1px solid ${p.tooltipBorder}`,
            borderRadius: 8,
            fontSize: 12,
            color: p.tooltipText,
          }}
          formatter={(value: number | string) => `${value}${unit}`}
        />
        {series.length > 1 && <Legend wrapperStyle={{ fontSize: 12, color: p.axis }} iconType="circle" iconSize={7} />}
        {series.map((s, i) => (
          <Bar key={s.key} dataKey={s.key} name={s.label} fill={p.series[i % p.series.length]} radius={[3, 3, 0, 0]} />
        ))}
      </RBarChart>
    </ResponsiveContainer>
  )
}
