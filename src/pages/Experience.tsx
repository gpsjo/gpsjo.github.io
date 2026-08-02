import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { getCollection } from '@/lib/content'
import { collections } from '@/lib/collections'
import { PageHeader } from '@/components/PageHeader'
import { useSeo } from '@/lib/seo'
import { isHiddenCollection } from '@/lib/preview'
import { formatDate } from '@/lib/utils'
import { NotFound } from './NotFound'

const ease = [0.22, 1, 0.36, 1] as const

/** The structure every role on this page is written against. */
const RECORD_SHAPE = [
  'Context',
  'Problem',
  'Constraints',
  'Decision',
  'Execution',
  'Trade-offs',
  'Outcome',
  'Reflection',
]

export function Experience() {
  const roles = getCollection('experience')
  const meta = collections.experience

  useSeo({
    title: meta.title,
    description: meta.intro,
    path: '/experience',
  })

  // Hidden collection (src/site.flags.ts) behaves as if it does not exist.
  if (isHiddenCollection('experience')) return <NotFound />

  return (
    <div className="pb-24">
      <PageHeader kicker="Experience" title="Written as decision records." intro={meta.intro}>
        <ul className="flex flex-wrap gap-1.5">
          {RECORD_SHAPE.map((s) => (
            <li key={s} className="rounded-full border border-border px-3 py-1 text-[0.6875rem] text-muted-foreground">
              {s}
            </li>
          ))}
        </ul>
      </PageHeader>

      <div className="container">
        {roles.length === 0 ? (
          <p className="py-16 text-sm text-muted-foreground">No roles published yet.</p>
        ) : (
          <div className="border-t border-border">
            {roles.map((role, i) => {
              const fm = role.frontmatter
              return (
                <motion.article
                  key={role.href}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-70px' }}
                  transition={{ duration: 0.45, ease, delay: Math.min(i * 0.06, 0.24) }}
                  className="grid gap-6 border-b border-border py-12 md:grid-cols-[200px_1fr] md:gap-12"
                >
                  <div>
                    <p className="text-xs tabular-nums text-muted-foreground">
                      {fm.timeframe ?? formatDate(fm.date, { year: 'numeric' })}
                    </p>
                    {fm.domain && <p className="mt-1.5 text-xs text-muted-foreground">{fm.domain}</p>}
                  </div>

                  <div className="min-w-0">
                    <h2 className="text-[1.375rem] font-medium tracking-tight text-balance">{fm.title}</h2>
                    {fm.role && <p className="mt-1.5 text-sm text-muted-foreground">{fm.role}</p>}

                    <p className="mt-5 max-w-measure text-[0.9375rem] leading-relaxed text-foreground/80 text-pretty">
                      {fm.summary}
                    </p>

                    {fm.takeaway && (
                      <p className="mt-5 max-w-measure border-l-2 border-border pl-4 text-[0.9375rem] leading-relaxed text-muted-foreground">
                        {fm.takeaway}
                      </p>
                    )}

                    {fm.metrics && fm.metrics.length > 0 && (
                      <dl className="mt-7 grid grid-cols-2 gap-x-8 gap-y-5 sm:grid-cols-3">
                        {fm.metrics.map((m) => (
                          <div key={m.label}>
                            <dd className="text-lg font-medium tabular-nums tracking-tight">{m.value}</dd>
                            <dt className="mt-0.5 text-xs leading-snug text-muted-foreground">{m.label}</dt>
                          </div>
                        ))}
                      </dl>
                    )}

                    {fm.tags && fm.tags.length > 0 && (
                      <ul className="mt-7 flex flex-wrap gap-1.5">
                        {fm.tags.map((t) => (
                          <li
                            key={t}
                            className="rounded-full border border-border px-2.5 py-0.5 text-[0.6875rem] text-muted-foreground"
                          >
                            {t}
                          </li>
                        ))}
                      </ul>
                    )}

                    <Link
                      to={role.href}
                      className="mt-7 inline-flex items-center gap-1.5 text-[0.8125rem] font-medium transition-colors hover:text-foreground/70"
                    >
                      Read the full decision record
                      <ArrowRight className="size-3.5" aria-hidden />
                    </Link>
                  </div>
                </motion.article>
              )
            })}
          </div>
        )}
      </div>
    </div>
  )
}
