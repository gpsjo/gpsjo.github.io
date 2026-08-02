import {
  Legend,
  PolarAngleAxis,
  PolarGrid,
  PolarRadiusAxis,
  Radar,
  RadarChart as RRadarChart,
  ResponsiveContainer,
  Tooltip,
} from 'recharts'
import { useChartPalette, type ChartProps } from '../Charts'

export default function RadarChartImpl({ data, xKey, series, height = 360, domain = [0, 5] }: ChartProps) {
  const p = useChartPalette()

  return (
    <ResponsiveContainer width="100%" height={height}>
      <RRadarChart data={data} outerRadius="72%">
        <PolarGrid stroke={p.grid} />
        <PolarAngleAxis dataKey={xKey} tick={{ fill: p.axis, fontSize: 11 }} />
        <PolarRadiusAxis domain={domain} tick={{ fill: p.axis, fontSize: 10 }} axisLine={false} />
        <Tooltip
          contentStyle={{
            background: p.tooltipBg,
            border: `1px solid ${p.tooltipBorder}`,
            borderRadius: 8,
            fontSize: 12,
            color: p.tooltipText,
          }}
        />
        <Legend wrapperStyle={{ fontSize: 12, color: p.axis }} iconType="circle" iconSize={7} />
        {series.map((s, i) => (
          <Radar
            key={s.key}
            name={s.label}
            dataKey={s.key}
            stroke={p.series[i % p.series.length]}
            fill={p.series[i % p.series.length]}
            fillOpacity={0.14}
            strokeWidth={1.75}
          />
        ))}
      </RRadarChart>
    </ResponsiveContainer>
  )
}
