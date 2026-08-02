import type { ReactNode } from 'react'
import { AlertTriangle, ArrowRight, CheckCircle2, Info, Lightbulb, ShieldAlert, XCircle } from 'lucide-react'
import { cn } from '@/lib/utils'

/* ------------------------------------------------------------------ */
/* Callout                                                             */
/* ------------------------------------------------------------------ */

const calloutStyles = {
  note: { icon: Info, ring: 'border-border', tint: 'bg-surface', label: 'Note' },
  insight: { icon: Lightbulb, ring: 'border-signal/25', tint: 'bg-signal/[0.06]', label: 'Insight' },
  warning: { icon: AlertTriangle, ring: 'border-amber-500/30', tint: 'bg-amber-500/[0.07]', label: 'Watch out' },
  risk: { icon: ShieldAlert, ring: 'border-red-500/25', tint: 'bg-red-500/[0.06]', label: 'Risk' },
  decision: { icon: CheckCircle2, ring: 'border-emerald-500/25', tint: 'bg-emerald-500/[0.06]', label: 'Decision' },
} as const

export function Callout({
  type = 'note',
  title,
  children,
}: {
  type?: keyof typeof calloutStyles
  title?: string
  children: ReactNode
}) {
  const s = calloutStyles[type]
  const Icon = s.icon

  return (
    <aside className={cn('not-prose my-8 rounded-lg border px-5 py-4', s.ring, s.tint)}>
      <div className="flex items-center gap-2">
        <Icon className="size-4 shrink-0 text-muted-foreground" aria-hidden />
        <p className="text-[0.8125rem] font-semibold tracking-tight">{title ?? s.label}</p>
      </div>
      <div className="mt-2 space-y-3 text-[0.9375rem] leading-relaxed text-foreground/80 [&_a]:underline [&_a]:underline-offset-4">
        {children}
      </div>
    </aside>
  )
}

/* ------------------------------------------------------------------ */
/* Metric strip                                                        */
/* ------------------------------------------------------------------ */

export function Metrics({
  items,
  caption,
}: {
  items: { label: string; value: string; note?: string }[]
  caption?: string
}) {
  return (
    <figure className="not-prose my-10">
      <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-lg border border-border bg-border sm:grid-cols-4">
        {items.map((m) => (
          <div key={m.label} className="bg-card px-5 py-6">
            <dd className="text-2xl font-medium tabular-nums tracking-tight">{m.value}</dd>
            <dt className="mt-1.5 text-xs leading-snug text-muted-foreground">{m.label}</dt>
            {m.note && <p className="mt-2 text-[0.6875rem] leading-snug text-muted-foreground/70">{m.note}</p>}
          </div>
        ))}
      </dl>
      {caption && <figcaption className="mt-3 text-xs text-muted-foreground">{caption}</figcaption>}
    </figure>
  )
}

/* ------------------------------------------------------------------ */
/* Decision record — the core unit of every case study                 */
/* ------------------------------------------------------------------ */

export function Decision({
  id,
  question,
  chose,
  rejected,
  because,
  cost,
  revisitWhen,
}: {
  id?: string
  question: string
  chose: string
  rejected: string[]
  because: string
  cost: string
  revisitWhen?: string
}) {
  return (
    <section className="not-prose my-10 overflow-hidden rounded-lg border border-border">
      <header className="flex items-start gap-3 border-b border-border bg-surface px-6 py-4">
        {id && <span className="mt-0.5 font-mono text-xs text-muted-foreground">{id}</span>}
        <h4 className="text-[0.9375rem] font-semibold leading-snug tracking-tight">{question}</h4>
      </header>

      <dl className="divide-y divide-border text-[0.9375rem]">
        <div className="flex flex-col gap-1 px-6 py-4 sm:flex-row sm:gap-6">
          <dt className="w-28 shrink-0 text-xs font-medium uppercase tracking-wider text-muted-foreground">Chose</dt>
          <dd className="font-medium leading-relaxed">{chose}</dd>
        </div>

        <div className="flex flex-col gap-1 px-6 py-4 sm:flex-row sm:gap-6">
          <dt className="w-28 shrink-0 text-xs font-medium uppercase tracking-wider text-muted-foreground">Rejected</dt>
          <dd className="leading-relaxed text-muted-foreground">
            <ul className="space-y-1.5">
              {rejected.map((r) => (
                <li key={r} className="flex gap-2">
                  <XCircle className="mt-1 size-3.5 shrink-0 opacity-50" aria-hidden />
                  <span>{r}</span>
                </li>
              ))}
            </ul>
          </dd>
        </div>

        <div className="flex flex-col gap-1 px-6 py-4 sm:flex-row sm:gap-6">
          <dt className="w-28 shrink-0 text-xs font-medium uppercase tracking-wider text-muted-foreground">Because</dt>
          <dd className="leading-relaxed text-foreground/80">{because}</dd>
        </div>

        <div className="flex flex-col gap-1 px-6 py-4 sm:flex-row sm:gap-6">
          <dt className="w-28 shrink-0 text-xs font-medium uppercase tracking-wider text-muted-foreground">
            What it cost
          </dt>
          <dd className="leading-relaxed text-foreground/80">{cost}</dd>
        </div>

        {revisitWhen && (
          <div className="flex flex-col gap-1 bg-surface px-6 py-4 sm:flex-row sm:gap-6">
            <dt className="w-28 shrink-0 text-xs font-medium uppercase tracking-wider text-muted-foreground">
              Revisit if
            </dt>
            <dd className="leading-relaxed text-foreground/80">{revisitWhen}</dd>
          </div>
        )}
      </dl>
    </section>
  )
}

/* ------------------------------------------------------------------ */
/* Trade-off ledger                                                    */
/* ------------------------------------------------------------------ */

export function TradeOffs({ items }: { items: { gain: string; give: string }[] }) {
  return (
    <div className="not-prose my-10 overflow-hidden rounded-lg border border-border">
      <div className="grid grid-cols-2 gap-px bg-border text-xs font-medium uppercase tracking-wider text-muted-foreground">
        <div className="bg-surface px-5 py-3">What this buys</div>
        <div className="bg-surface px-5 py-3">What it costs</div>
      </div>
      <div className="grid grid-cols-2 gap-px bg-border">
        {items.map((t, i) => [
          <div key={`g-${i}`} className="bg-card px-5 py-4 text-[0.9375rem] leading-relaxed">
            {t.gain}
          </div>,
          <div key={`c-${i}`} className="bg-card px-5 py-4 text-[0.9375rem] leading-relaxed text-muted-foreground">
            {t.give}
          </div>,
        ])}
      </div>
    </div>
  )
}

/* ------------------------------------------------------------------ */
/* When NOT to use AI — the section that makes people trust the rest   */
/* ------------------------------------------------------------------ */

export function WhenNotToUseAI({ items }: { items: string[] }) {
  return (
    <section className="not-prose my-10 rounded-lg border border-border bg-surface p-6">
      <div className="flex items-center gap-2">
        <XCircle className="size-4 text-muted-foreground" aria-hidden />
        <h4 className="text-[0.9375rem] font-semibold tracking-tight">When not to use AI here</h4>
      </div>
      <ul className="mt-4 space-y-3">
        {items.map((item) => (
          <li key={item} className="flex gap-3 text-[0.9375rem] leading-relaxed text-foreground/80">
            <span className="mt-2 size-1 shrink-0 rounded-full bg-muted-foreground/60" aria-hidden />
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </section>
  )
}

/* ------------------------------------------------------------------ */
/* Framework / numbered steps                                          */
/* ------------------------------------------------------------------ */

export function Framework({
  name,
  steps,
}: {
  name?: string
  steps: { title: string; body: string }[]
}) {
  return (
    <section className="not-prose my-10">
      {name && <p className="kicker mb-5">{name}</p>}
      <ol className="space-y-px overflow-hidden rounded-lg border border-border bg-border">
        {steps.map((s, i) => (
          <li key={s.title} className="flex gap-5 bg-card px-6 py-5">
            <span className="mt-0.5 font-mono text-xs tabular-nums text-muted-foreground">
              {String(i + 1).padStart(2, '0')}
            </span>
            <div>
              <p className="text-[0.9375rem] font-medium tracking-tight">{s.title}</p>
              <p className="mt-1.5 text-[0.9375rem] leading-relaxed text-muted-foreground">{s.body}</p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  )
}

/* ------------------------------------------------------------------ */
/* Before / after                                                      */
/* ------------------------------------------------------------------ */

export function BeforeAfter({
  before,
  after,
  beforeLabel = 'Before',
  afterLabel = 'After',
}: {
  before: ReactNode
  after: ReactNode
  beforeLabel?: string
  afterLabel?: string
}) {
  return (
    <div className="not-prose my-10 grid gap-4 md:grid-cols-[1fr_auto_1fr] md:items-center">
      <div className="rounded-lg border border-border bg-surface p-5">
        <p className="kicker mb-3">{beforeLabel}</p>
        <div className="text-[0.9375rem] leading-relaxed text-muted-foreground">{before}</div>
      </div>
      <ArrowRight className="mx-auto hidden size-5 text-muted-foreground md:block" aria-hidden />
      <div className="rounded-lg border border-border bg-card p-5">
        <p className="kicker mb-3">{afterLabel}</p>
        <div className="text-[0.9375rem] leading-relaxed">{after}</div>
      </div>
    </div>
  )
}

/* ------------------------------------------------------------------ */
/* Pull quote                                                          */
/* ------------------------------------------------------------------ */

export function Pull({ children, attribution }: { children: ReactNode; attribution?: string }) {
  return (
    <figure className="not-prose my-12 border-l-2 border-foreground/25 pl-6">
      <blockquote className="text-xl font-medium leading-snug tracking-tight text-balance">{children}</blockquote>
      {attribution && <figcaption className="mt-3 text-[0.8125rem] text-muted-foreground">{attribution}</figcaption>}
    </figure>
  )
}

/* ------------------------------------------------------------------ */
/* Section divider with a label                                        */
/* ------------------------------------------------------------------ */

export function Marker({ children }: { children: ReactNode }) {
  return (
    <div className="not-prose my-14 flex items-center gap-4">
      <span className="kicker whitespace-nowrap">{children}</span>
      <span className="h-px flex-1 bg-border" />
    </div>
  )
}
