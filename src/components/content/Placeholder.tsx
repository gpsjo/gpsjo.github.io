import { cn } from '@/lib/utils'

/**
 * Deliberately abstract illustration blocks. Better than a stock photo and
 * better than an empty space — they hold the layout while signalling that
 * the visual is schematic, not a screenshot of something that exists.
 */
export function Placeholder({
  label,
  caption,
  ratio = '16 / 9',
  className,
}: {
  label?: string
  caption?: string
  ratio?: string
  className?: string
}) {
  return (
    <figure className={cn('not-prose my-10', className)}>
      <div
        className="relative flex items-center justify-center overflow-hidden rounded-lg border border-border bg-surface"
        style={{ aspectRatio: ratio }}
      >
        <svg className="absolute inset-0 size-full opacity-[0.5]" aria-hidden>
          <defs>
            <pattern id="ph-grid" width="24" height="24" patternUnits="userSpaceOnUse">
              <path d="M24 0H0v24" fill="none" stroke="currentColor" strokeWidth="0.5" className="text-border" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#ph-grid)" />
        </svg>
        {label && (
          <span className="relative z-10 rounded-full border border-border bg-background/80 px-3.5 py-1.5 text-[0.6875rem] font-medium uppercase tracking-wider text-muted-foreground backdrop-blur">
            {label}
          </span>
        )}
      </div>
      {caption && <figcaption className="mt-3 text-xs text-muted-foreground">{caption}</figcaption>}
    </figure>
  )
}

/**
 * Low-fidelity wireframe rendered from a simple spec, so a case study can
 * show interface intent without shipping a Figma export.
 *
 *   <Wireframe
 *     caption="Reviewer queue"
 *     rows={[
 *       { blocks: [{ w: 2, label: 'Nav' }, { w: 8, label: 'Claim queue' }, { w: 2, label: 'Filters' }] },
 *     ]}
 *   />
 */
export function Wireframe({
  rows,
  caption,
  className,
}: {
  rows: { blocks: { w: number; label?: string; h?: number; emphasis?: boolean }[] }[]
  caption?: string
  className?: string
}) {
  return (
    <figure className={cn('not-prose my-10', className)}>
      <div className="space-y-2 rounded-lg border border-border bg-surface p-4">
        {rows.map((row, ri) => (
          <div key={ri} className="grid grid-cols-12 gap-2">
            {row.blocks.map((b, bi) => (
              <div
                key={bi}
                className={cn(
                  'flex items-center justify-center rounded-md border text-[0.625rem] font-medium uppercase tracking-wider',
                  b.emphasis
                    ? 'border-foreground/25 bg-foreground/[0.06] text-foreground/70'
                    : 'border-border bg-background text-muted-foreground/70',
                )}
                style={{ gridColumn: `span ${b.w} / span ${b.w}`, minHeight: b.h ?? 44 }}
              >
                {b.label}
              </div>
            ))}
          </div>
        ))}
      </div>
      {caption && <figcaption className="mt-3 text-xs text-muted-foreground">{caption}</figcaption>}
    </figure>
  )
}
