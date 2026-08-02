import { lazy, Suspense, type ReactNode } from 'react'
import { useTheme } from '@/components/layout/ThemeProvider'

/**
 * Charts are lazy-loaded: recharts + d3 is ~180kB gzipped and most pages
 * never render one. The Suspense fallback reserves the layout height so
 * nothing shifts when it arrives (protects the CLS score).
 */

const Recharts = {
  Bar: lazy(() => import('./charts/BarChartImpl')),
  Line: lazy(() => import('./charts/LineChartImpl')),
  Radar: lazy(() => import('./charts/RadarChartImpl')),
}

export interface ChartSeries {
  key: string
  label: string
}

export interface ChartProps {
  data: Record<string, string | number>[]
  /** Key in each datum used for the category axis. */
  xKey: string
  series: ChartSeries[]
  caption?: string
  height?: number
  /** Appended to axis ticks and tooltips, e.g. "%" or " s". */
  unit?: string
  domain?: [number, number]
}

function Frame({ caption, height = 320, children }: { caption?: string; height?: number; children: ReactNode }) {
  return (
    <figure className="not-prose my-10">
      <div className="rounded-lg border border-border bg-card p-5" style={{ minHeight: height + 40 }}>
        {children}
      </div>
      {caption && <figcaption className="mt-3 text-xs leading-relaxed text-muted-foreground">{caption}</figcaption>}
    </figure>
  )
}

function Loading({ height }: { height: number }) {
  return (
    <div className="flex items-center justify-center text-xs text-muted-foreground" style={{ height }}>
      Loading chart…
    </div>
  )
}

export function useChartPalette() {
  const { theme } = useTheme()
  const dark = theme === 'dark'
  return {
    grid: dark ? '#26262b' : '#e8eaee',
    axis: dark ? '#8b8b95' : '#6b7178',
    series: dark
      ? ['#e8ecf2', '#5aa9f0', '#f0b34a', '#6fd39a', '#c98af0']
      : ['#17181c', '#2a7fd4', '#c98314', '#2f9e68', '#8a4fc4'],
    tooltipBg: dark ? '#101012' : '#ffffff',
    tooltipBorder: dark ? '#2a2a30' : '#e2e5ea',
    tooltipText: dark ? '#eef1f5' : '#131417',
  }
}

export function BarChart(props: ChartProps) {
  const height = props.height ?? 320
  return (
    <Frame caption={props.caption} height={height}>
      <Suspense fallback={<Loading height={height} />}>
        <Recharts.Bar {...props} />
      </Suspense>
    </Frame>
  )
}

export function LineChart(props: ChartProps) {
  const height = props.height ?? 320
  return (
    <Frame caption={props.caption} height={height}>
      <Suspense fallback={<Loading height={height} />}>
        <Recharts.Line {...props} />
      </Suspense>
    </Frame>
  )
}

export function RadarChart(props: ChartProps) {
  const height = props.height ?? 360
  return (
    <Frame caption={props.caption} height={height}>
      <Suspense fallback={<Loading height={height} />}>
        <Recharts.Radar {...props} />
      </Suspense>
    </Frame>
  )
}

/**
 * A pure-CSS comparison bar. No chart library, no layout shift, works with
 * JS disabled — the right default for a simple "A vs B" score comparison.
 */
export function ScoreBars({
  items,
  max = 100,
  unit = '',
  caption,
}: {
  items: { label: string; value: number; note?: string }[]
  max?: number
  unit?: string
  caption?: string
}) {
  return (
    <figure className="not-prose my-10">
      <ul className="space-y-4">
        {items.map((item) => (
          <li key={item.label}>
            <div className="mb-1.5 flex items-baseline justify-between gap-4">
              <span className="text-[0.875rem] font-medium">{item.label}</span>
              <span className="text-[0.875rem] tabular-nums text-muted-foreground">
                {item.value}
                {unit}
              </span>
            </div>
            <div className="h-1.5 w-full overflow-hidden rounded-full bg-muted">
              <div
                className="h-full rounded-full bg-foreground/75"
                style={{ width: `${Math.min(100, (item.value / max) * 100)}%` }}
              />
            </div>
            {item.note && <p className="mt-1.5 text-xs text-muted-foreground">{item.note}</p>}
          </li>
        ))}
      </ul>
      {caption && <figcaption className="mt-5 text-xs leading-relaxed text-muted-foreground">{caption}</figcaption>}
    </figure>
  )
}
