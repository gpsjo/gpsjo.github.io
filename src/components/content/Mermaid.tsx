import { useEffect, useId, useRef, useState } from 'react'
import { useTheme } from '@/components/layout/ThemeProvider'
import { cn } from '@/lib/utils'

/**
 * Mermaid diagrams, loaded lazily so the ~500kB parser never touches the
 * critical path of a page that has no diagram on it.
 *
 * Usage in MDX:
 *   <Mermaid caption="Claim pipeline">{`
 *     flowchart LR
 *       A[Email] --> B[Parse]
 *   `}</Mermaid>
 */
export function Mermaid({
  children,
  caption,
  className,
}: {
  children: string
  caption?: string
  className?: string
}) {
  const { theme } = useTheme()
  const ref = useRef<HTMLDivElement>(null)
  const rawId = useId()
  const id = `mermaid-${rawId.replace(/[^a-zA-Z0-9]/g, '')}`
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    let cancelled = false

    async function render() {
      try {
        const mermaid = (await import('mermaid')).default
        const isDark = theme === 'dark'

        mermaid.initialize({
          startOnLoad: false,
          securityLevel: 'strict',
          fontFamily: 'InterVariable, Inter, ui-sans-serif, system-ui, sans-serif',
          fontSize: 13,
          theme: 'base',
          themeVariables: {
            background: 'transparent',
            primaryColor: isDark ? '#17171a' : '#f6f7f9',
            primaryTextColor: isDark ? '#eef1f5' : '#131417',
            primaryBorderColor: isDark ? '#2c2c31' : '#dfe2e7',
            lineColor: isDark ? '#5a5a63' : '#9aa0a8',
            secondaryColor: isDark ? '#1d1d21' : '#eef0f3',
            tertiaryColor: isDark ? '#111113' : '#fafbfc',
            noteBkgColor: isDark ? '#1d1d21' : '#f6f7f9',
            noteTextColor: isDark ? '#eef1f5' : '#131417',
            noteBorderColor: isDark ? '#2c2c31' : '#dfe2e7',
            clusterBkg: isDark ? '#0f0f11' : '#fbfcfd',
            clusterBorder: isDark ? '#2c2c31' : '#e6e9ed',
          },
          flowchart: { curve: 'basis', padding: 16, useMaxWidth: true },
          sequence: { useMaxWidth: true },
        })

        const { svg } = await mermaid.render(id, children.trim())
        if (!cancelled && ref.current) {
          ref.current.innerHTML = svg
          setError(null)
        }
      } catch (e) {
        if (!cancelled) setError(e instanceof Error ? e.message : 'Diagram failed to render')
      }
    }

    void render()
    return () => {
      cancelled = true
    }
  }, [children, theme, id])

  return (
    <figure className={cn('mermaid-figure my-10 not-prose', className)}>
      <div className="overflow-x-auto rounded-lg border border-border bg-surface p-6">
        {error ? (
          <pre className="whitespace-pre-wrap text-xs text-muted-foreground">{error}</pre>
        ) : (
          <div ref={ref} className="flex justify-center [&_svg]:max-w-full" />
        )}
      </div>
      {caption && (
        <figcaption className="mt-3 text-center text-xs text-muted-foreground">{caption}</figcaption>
      )}
    </figure>
  )
}
