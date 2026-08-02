import {
  CartesianGrid,
  Legend,
  Line,
  LineChart as RLineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'
import { useChartPalette, type ChartProps } from '../Charts'

export default function LineChartImpl({ data, xKey, series, height = 320, unit = '', domain }: ChartProps) {
  const p = useChartPalette()

  return (
    <ResponsiveContainer width="100%" height={height}>
      <RLineChart data={data} margin={{ top: 8, right: 12, bottom: 4, left: -18 }}>
        <CartesianGrid stroke={p.grid} vertical={false} />
        <XAxis dataKey={xKey} tick={{ fill: p.axis, fontSize: 11 }} axisLine={{ stroke: p.grid }} tickLine={false} />
        <YAxis
          tick={{ fill: p.axis, fontSize: 11 }}
          axisLine={false}
          tickLine={false}
          domain={domain}
          tickFormatter={(v) => `${v}${unit}`}
        />
        <Tooltip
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
          <Line
            key={s.key}
            type="monotone"
            dataKey={s.key}
            name={s.label}
            stroke={p.series[i % p.series.length]}
            strokeWidth={1.75}
            dot={{ r: 2.5, strokeWidth: 0, fill: p.series[i % p.series.length] }}
            activeDot={{ r: 4 }}
          />
        ))}
      </RLineChart>
    </ResponsiveContainer>
  )
}
