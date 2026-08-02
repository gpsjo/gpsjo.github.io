import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ExternalLink, Github } from 'lucide-react'
import { liveProducts } from '@/data/live-products'
import { PageHeader } from '@/components/PageHeader'
import { StatusBadge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { useSeo } from '@/lib/seo'

export function LiveProducts() {
  useSeo({
    title: 'Built from scratch',
    description:
      'Products I built and deployed solo — delayrepay.today and tooldev.in — with honest, dated numbers and what each one exists to prove.',
    path: '/live-products',
  })

  return (
    <div className="pb-24">
      <PageHeader
        kicker="Built from scratch"
        title="Things I built and deployed myself."
        intro="Not concepts. Domains I own, code I wrote, products anyone can open right now. Each entry says what I personally built, what it exists to prove, and what the numbers actually are."
        disclosure="Every figure here is dated and sourced. Where a product has no meaningful usage yet, this page says so rather than rounding a number up."
      />

      <div className="container space-y-6">
        {liveProducts.map((p, i) => (
          <motion.article
            key={p.name}
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.45, delay: Math.min(i * 0.06, 0.24) }}
            className="rounded-lg border border-border bg-card p-7 sm:p-9"
          >
            <div className="flex flex-wrap items-center gap-3">
              <h2 className="text-display-md">{p.name}</h2>
              <StatusBadge status={p.status} />
              {p.handle && (
                <span className="text-[0.8125rem] tabular-nums text-muted-foreground">{p.handle}</span>
              )}
            </div>
            <p className="mt-2 text-[0.9375rem] text-muted-foreground">{p.tagline}</p>
            <p className="mt-3 text-[0.8125rem] text-muted-foreground">
              <span className="text-foreground/70">Built by</span> {p.role}
            </p>

            {p.metrics && p.metrics.length > 0 && (
              <>
                <dl className="mt-7 grid gap-x-10 gap-y-5 border-t border-border pt-6 sm:grid-cols-3">
                  {p.metrics.map((m) => (
                    <div key={m.label}>
                      <dd className="text-xl font-medium tabular-nums tracking-tight">{m.value}</dd>
                      <dt className="mt-1 text-xs text-muted-foreground">{m.label}</dt>
                      {m.note && <p className="mt-1.5 text-xs leading-snug text-muted-foreground/70">{m.note}</p>}
                    </div>
                  ))}
                </dl>
                {p.asOf && <p className="mt-4 text-xs text-muted-foreground/70">Figures as of {p.asOf}.</p>}
              </>
            )}

            <div className="mt-8 grid gap-10 lg:grid-cols-[1.5fr_1fr]">
              <div>
                <p className="max-w-measure text-[0.9375rem] leading-relaxed text-foreground/80 text-pretty">
                  {p.description}
                </p>

                <div className="mt-7">
                  <p className="kicker mb-2.5">Why it exists</p>
                  <p className="max-w-measure text-[0.9375rem] leading-relaxed text-muted-foreground text-pretty">
                    {p.thesis}
                  </p>
                </div>

                {p.learned && (
                  <div className="mt-7">
                    <p className="kicker mb-2.5">What building it taught me</p>
                    <p className="max-w-measure border-l-2 border-border pl-4 text-[0.9375rem] leading-relaxed text-muted-foreground text-pretty">
                      {p.learned}
                    </p>
                  </div>
                )}

                <div className="mt-7 flex flex-wrap gap-2">
                  {p.links.demo && (
                    <Button asChild size="sm" variant="outline">
                      <a href={p.links.demo} target="_blank" rel="noreferrer">
                        Live
                        <ExternalLink aria-hidden />
                      </a>
                    </Button>
                  )}
                  {p.links.repo && (
                    <Button asChild size="sm" variant="outline">
                      <a href={p.links.repo} target="_blank" rel="noreferrer">
                        <Github aria-hidden />
                        Source
                      </a>
                    </Button>
                  )}
                  {p.links.caseStudy && (
                    <Button asChild size="sm" variant="ghost">
                      <Link to={p.links.caseStudy}>Case study</Link>
                    </Button>
                  )}
                </div>
              </div>

              <div className="space-y-7 lg:border-l lg:border-border lg:pl-10">
                <div>
                  <p className="kicker mb-2.5">Traction</p>
                  <p className="text-[0.9375rem] leading-relaxed text-muted-foreground">
                    {p.traction ?? 'Nothing meaningful to report yet.'}
                  </p>
                </div>

                {p.links.caseStudy && (
                  <div>
                    <p className="kicker mb-2.5">Product thinking</p>
                    <Link
                      to={p.links.caseStudy}
                      className="text-[0.875rem] text-muted-foreground transition-colors hover:text-foreground"
                    >
                      Read the case study →
                    </Link>
                  </div>
                )}

                {p.stack.length > 0 && (
                  <div>
                    <p className="kicker mb-2.5">Stack</p>
                    <ul className="flex flex-wrap gap-1.5">
                      {p.stack.map((s) => (
                        <li
                          key={s}
                          className="rounded-full border border-border px-2.5 py-0.5 text-[0.6875rem] text-muted-foreground"
                        >
                          {s}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                <div>
                  <p className="kicker mb-2.5">
                    {p.status === 'Planned' ? 'Candidate' : p.status === 'Archived' ? 'Why it stopped' : 'Shipping next'}
                  </p>
                  <ul className="space-y-2">
                    {p.nextUp.map((n) => (
                      <li key={n} className="flex gap-2.5 text-[0.875rem] leading-relaxed text-muted-foreground">
                        <span className="mt-2 size-1 shrink-0 rounded-full bg-muted-foreground/50" aria-hidden />
                        {n}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </motion.article>
        ))}
      </div>
    </div>
  )
}
