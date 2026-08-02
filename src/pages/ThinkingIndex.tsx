import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { thinkingGroups, allTopicSlugs } from '@/data/thinking-map'
import { getCollection } from '@/lib/content'
import { collections } from '@/lib/collections'
import { PageHeader } from '@/components/PageHeader'
import { useSeo } from '@/lib/seo'
import { isHiddenCollection } from '@/lib/preview'
import { cn } from '@/lib/utils'
import { NotFound } from './NotFound'

const ease = [0.22, 1, 0.36, 1] as const

/** Every published entry carries these five sections. Stated up front so the shelf reads as a system. */
const ENTRY_SHAPE = [
  { label: 'Explanation', note: 'The mental model, without the marketing' },
  { label: 'Framework', note: 'The checklist I actually run' },
  { label: 'Examples', note: 'Products that get it right and wrong' },
  { label: 'Trade-offs', note: 'What each choice costs' },
  { label: 'When not to use AI', note: 'The section most posts skip' },
]

export function ThinkingIndex() {
  const published = getCollection('thinking')
  const publishedBySlug = new Map(published.map((e) => [e.slug, e]))
  const meta = collections.thinking

  const coverage = Math.round((published.filter((e) => allTopicSlugs.includes(e.slug)).length / allTopicSlugs.length) * 100)

  useSeo({
    title: meta.title,
    description: meta.intro,
    path: '/ai-product-thinking',
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'CollectionPage',
      name: meta.title,
      description: meta.intro,
      hasPart: published.map((e) => ({
        '@type': 'Article',
        headline: e.frontmatter.title,
        url: `https://gpsjo.github.io${e.href}`,
      })),
    },
  })

  // Hidden collection (src/site.flags.ts) behaves as if it does not exist.
  if (isHiddenCollection('thinking')) return <NotFound />

  return (
    <div className="pb-24">
      <PageHeader kicker="AI Product Thinking" title={meta.title} intro={meta.intro}>
        <div className="flex flex-wrap items-center gap-x-8 gap-y-3 border-t border-border pt-6 text-sm">
          <p className="tabular-nums text-muted-foreground">
            <span className="font-medium text-foreground">{published.length}</span> of {allTopicSlugs.length} topics
            written
          </p>
          <div className="flex items-center gap-3">
            <div className="h-1 w-32 overflow-hidden rounded-full bg-muted">
              <div className="h-full rounded-full bg-foreground/70" style={{ width: `${coverage}%` }} />
            </div>
            <span className="text-xs tabular-nums text-muted-foreground">{coverage}%</span>
          </div>
        </div>
      </PageHeader>

      {/* Entry shape */}
      <section className="container mb-16">
        <div className="grid gap-px overflow-hidden rounded-lg border border-border bg-border sm:grid-cols-2 lg:grid-cols-5">
          {ENTRY_SHAPE.map((s, i) => (
            <div key={s.label} className="bg-card px-5 py-6">
              <p className="font-mono text-xs text-muted-foreground">{String(i + 1).padStart(2, '0')}</p>
              <p className="mt-3 text-[0.875rem] font-medium tracking-tight">{s.label}</p>
              <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">{s.note}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Groups */}
      <div className="container space-y-20">
        {thinkingGroups.map((group, gi) => (
          <section key={group.id} id={group.id}>
            <div className="mb-8 max-w-2xl">
              <p className="kicker mb-3">{String(gi + 1).padStart(2, '0')}</p>
              <h2 className="text-display-md text-balance">{group.label}</h2>
              <p className="mt-3 text-[0.9375rem] leading-relaxed text-muted-foreground text-pretty">{group.intro}</p>
            </div>

            <ul className="grid gap-px overflow-hidden rounded-lg border border-border bg-border sm:grid-cols-2 lg:grid-cols-3">
              {group.topics.map((topic, i) => {
                const entry = publishedBySlug.get(topic.slug)

                return (
                  <motion.li
                    key={topic.slug}
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.35, delay: Math.min(i * 0.03, 0.2) }}
                    className="bg-card"
                  >
                    {entry ? (
                      <Link
                        to={entry.href}
                        className="group flex h-full flex-col p-6 transition-colors hover:bg-accent/40"
                      >
                        <div className="flex items-start justify-between gap-3">
                          <h3 className="text-[0.9375rem] font-medium tracking-tight">{topic.label}</h3>
                          <ArrowUpRight
                            className="mt-0.5 size-3.5 shrink-0 text-muted-foreground transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                            aria-hidden
                          />
                        </div>
                        <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground text-pretty">
                          {topic.question}
                        </p>
                        <p className="mt-5 text-xs tabular-nums text-muted-foreground">
                          {entry.readingMinutes} min read
                        </p>
                      </Link>
                    ) : (
                      <div className={cn('flex h-full flex-col p-6')} aria-disabled>
                        <div className="flex items-start justify-between gap-3">
                          <h3 className="text-[0.9375rem] font-medium tracking-tight text-muted-foreground/70">
                            {topic.label}
                          </h3>
                        </div>
                        <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground/60 text-pretty">
                          {topic.question}
                        </p>
                        <p className="mt-5 text-xs uppercase tracking-wider text-muted-foreground/50">Not yet written</p>
                      </div>
                    )}
                  </motion.li>
                )
              })}
            </ul>
          </section>
        ))}
      </div>
    </div>
  )
}
