import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import { motion } from 'framer-motion'
import type { Entry } from '@/lib/content'
import { collections } from '@/lib/collections'
import { StatusBadge } from '@/components/ui/badge'
import { cn, formatDate } from '@/lib/utils'

interface EntryCardProps {
  entry: Entry
  /** feature = large hero card, list = dense row, grid = medium tile. */
  variant?: 'feature' | 'list' | 'grid'
  index?: number
  showCollection?: boolean
}

const ease = [0.22, 1, 0.36, 1] as const

export function EntryCard({ entry, variant = 'grid', index = 0, showCollection = false }: EntryCardProps) {
  const { frontmatter: fm } = entry
  const meta = collections[entry.collection]

  const wrapper = (children: ReactNode) => (
    <motion.article
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.42, ease, delay: Math.min(index * 0.05, 0.25) }}
    >
      {children}
    </motion.article>
  )

  if (variant === 'list') {
    return wrapper(
      <Link
        to={entry.href}
        className="group flex flex-col gap-3 border-b border-border py-7 transition-colors first:border-t-0 sm:flex-row sm:items-baseline sm:gap-8"
      >
        <div className="flex w-full shrink-0 items-center gap-3 text-xs text-muted-foreground sm:w-36 sm:flex-col sm:items-start sm:gap-1.5">
          <time dateTime={fm.date} className="tabular-nums">
            {formatDate(fm.date, { year: 'numeric', month: 'short' })}
          </time>
          {showCollection && <span className="sm:hidden">·</span>}
          {showCollection && <span>{meta.label}</span>}
        </div>

        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2.5">
            <h3 className="text-[1.0625rem] font-medium tracking-tight transition-colors group-hover:text-foreground/70">
              {fm.title}
            </h3>
            <StatusBadge status={fm.status} />
            {fm.verdict && (
              <span className="text-[0.6875rem] font-medium uppercase tracking-wider text-muted-foreground">
                {fm.verdict}
              </span>
            )}
          </div>
          <p className="mt-2 max-w-measure text-sm leading-relaxed text-muted-foreground text-pretty">{fm.summary}</p>
          {fm.takeaway && (
            <p className="mt-2.5 max-w-measure border-l-2 border-border pl-3 text-sm italic leading-relaxed text-muted-foreground">
              {fm.takeaway}
            </p>
          )}
        </div>

        <div className="shrink-0 text-xs tabular-nums text-muted-foreground">{entry.readingMinutes} min</div>
      </Link>,
    )
  }

  if (variant === 'feature') {
    return wrapper(
      <Link
        to={entry.href}
        className="group relative flex flex-col overflow-hidden rounded-lg border border-border bg-card p-7 transition-colors hover:border-foreground/20 sm:p-9"
      >
        <div className="mb-5 flex flex-wrap items-center gap-2.5">
          {showCollection && <span className="kicker">{meta.label}</span>}
          <StatusBadge status={fm.status} />
          {fm.domain && <span className="text-[0.6875rem] text-muted-foreground">{fm.domain}</span>}
        </div>

        <h3 className="max-w-2xl text-display-md text-balance">{fm.title}</h3>
        <p className="mt-4 max-w-measure text-[0.9375rem] leading-relaxed text-muted-foreground text-pretty">
          {fm.summary}
        </p>

        {fm.metrics && fm.metrics.length > 0 && (
          <dl className="mt-8 grid grid-cols-2 gap-x-8 gap-y-5 border-t border-border pt-6 sm:grid-cols-4">
            {fm.metrics.slice(0, 4).map((m) => (
              <div key={m.label}>
                <dd className="text-xl font-medium tabular-nums tracking-tight">{m.value}</dd>
                <dt className="mt-1 text-xs leading-snug text-muted-foreground">{m.label}</dt>
              </div>
            ))}
          </dl>
        )}

        <div className="mt-8 flex items-center gap-2 text-[0.8125rem] font-medium">
          Read the study
          <ArrowUpRight className="size-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          <span className="ml-auto text-xs font-normal tabular-nums text-muted-foreground">
            {entry.readingMinutes} min · {entry.wordCount.toLocaleString('en-GB')} words
          </span>
        </div>
      </Link>,
    )
  }

  return wrapper(
    <Link
      to={entry.href}
      className={cn(
        'group flex h-full flex-col rounded-lg border border-border bg-card p-6 transition-colors hover:border-foreground/20',
      )}
    >
      <div className="mb-4 flex flex-wrap items-center gap-2">
        {showCollection && <span className="kicker">{meta.label}</span>}
        <StatusBadge status={fm.status} />
      </div>
      <h3 className="text-[1.0625rem] font-medium leading-snug tracking-tight text-balance">{fm.title}</h3>
      <p className="mt-2.5 flex-1 text-sm leading-relaxed text-muted-foreground text-pretty">{fm.summary}</p>
      <div className="mt-6 flex items-center justify-between text-xs text-muted-foreground">
        <time dateTime={fm.date} className="tabular-nums">
          {formatDate(fm.date, { year: 'numeric', month: 'short' })}
        </time>
        <span className="tabular-nums">{entry.readingMinutes} min</span>
      </div>
    </Link>,
  )
}
