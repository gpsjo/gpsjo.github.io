import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowRight, ArrowUpRight } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { StatusBadge } from '@/components/ui/badge'
import { EntryCard } from '@/components/EntryCard'
import { Sweep, SweepSequence } from '@/components/Sweep'
import { SectionHeading } from '@/components/PageHeader'
import { collectionList } from '@/lib/collections'
import { liveProducts } from '@/data/live-products'
import { isHiddenHref } from '@/lib/preview'
import { getCollection, latest } from '@/lib/content'
import { arc, site } from '@/site.config'
import { useSeo } from '@/lib/seo'
import { cn } from '@/lib/utils'

const ease = [0.22, 1, 0.36, 1] as const

export function Home() {
  const caseStudies = getCollection('case-studies').slice(0, 2)
  const recent = latest(6)
  /** Products with their own domain — excludes this site and the Planned slot.
   *  liveProducts is already sorted Live → In progress → Planned → Archived. */
  const shipped = liveProducts.filter((p) => p.status !== 'Planned' && p.name !== 'This site').slice(0, 2)

  /* Hidden sections (see src/site.flags.ts) must not be linked to from here.
     The CTAs fall back in order, so the hero always has something to point at. */
  const showThinking = !isHiddenHref('/ai-product-thinking')
  const showExperience = !isHiddenHref('/experience')
  const heroCtas = [
    { label: 'How I have worked', href: '/experience' },
    { label: 'What I have built', href: '/live-products' },
    { label: 'Résumé', href: '/resume' },
    { label: 'Self-directed AI work', href: '/evaluations' },
  ]
    .filter((c) => !isHiddenHref(c.href))
    .slice(0, 3)
  /** Experience has its own section above, so it never appears in the map. */
  const sectionMap = collectionList.filter((c) => c.key !== 'experience' && !isHiddenHref(`/${c.route}`))

  useSeo({
    title: undefined,
    description: site.positioning,
    path: '/',
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'ProfilePage',
      mainEntity: {
        '@type': 'Person',
        name: site.name,
        jobTitle: site.role,
        description: site.positioning,
        url: site.url,
        sameAs: [site.socials.github, site.socials.linkedin].filter(Boolean),
      },
    },
  })

  return (
    <>
      {/* ================================================================ */}
      {/* Hero — the 30-second test                                        */}
      {/* ================================================================ */}
      <section className="relative overflow-hidden border-b border-border">
        <div className="pointer-events-none absolute inset-0 grid-field" aria-hidden />

        <div className="container relative pb-20 pt-20 md:pb-28 md:pt-32">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease }}
            className="max-w-4xl"
          >
            <p className="kicker mb-6">Engineer → Scrum Master → Product Owner · Amadeus Labs</p>

            <h1 className="text-display-xl text-balance">
              <SweepSequence count={3}>
                An experienced developer turned <Sweep index={0}>Product Owner</Sweep> who{' '}
                <Sweep index={1}>gets results</Sweep> irrespective of the tools — and{' '}
                <Sweep index={2}>knows when not to use AI</Sweep>.
              </SweepSequence>
            </h1>

            <p className="mt-8 max-w-measure text-lg leading-relaxed text-muted-foreground text-pretty md:text-xl">
              Three and a half years building rail ticketing and exchange systems, a year owning the Swedish market as
              Product Owner and Scrum Master, and now the Swiss competency centre — writing requirements for SBB with
              the operator in the room. Every case study here ends with{' '}
              {showThinking ? (
                <Link to="/ai-product-thinking/when-not-to-use-ai" className="link-underline text-foreground">
                  the AI features I would decline
                </Link>
              ) : (
                <span className="text-foreground">the AI features I would decline</span>
              )}{' '}
              and why, which is the part of the job I find most people skip. Outside work I build my own things:{' '}
              <a href="https://tooldev.in" target="_blank" rel="noreferrer" className="link-underline text-foreground">
                tooldev.in
              </a>{' '}
              is live, and{' '}
              <a href="https://delayrepay.today" target="_blank" rel="noreferrer" className="link-underline text-foreground">
                delayrepay.today
              </a>{' '}
              was a demand study I ran and then archived when the answer came back no.
            </p>

            <div className="mt-10 flex flex-wrap gap-3">
              {heroCtas.map((cta, i) => (
                <Button key={cta.href} asChild size="lg" variant={i === 0 ? 'default' : i === 1 ? 'outline' : 'ghost'}>
                  <Link to={cta.href}>
                    {cta.label}
                    {i === 0 && <ArrowRight aria-hidden />}
                  </Link>
                </Button>
              ))}
            </div>

            <dl className="mt-16 flex flex-wrap gap-x-12 gap-y-6 border-t border-border pt-8 text-sm">
              <div>
                <dd className="text-2xl font-medium tabular-nums tracking-tight">5</dd>
                <dt className="mt-1 text-xs text-muted-foreground">Years at Amadeus Labs</dt>
              </div>
              <div>
                <dd className="text-2xl font-medium tabular-nums tracking-tight">3</dd>
                <dt className="mt-1 text-xs text-muted-foreground">Rail markets: CH · FR · SE</dt>
              </div>
              <div>
                <dd className="text-2xl font-medium tabular-nums tracking-tight">91%</dd>
                <dt className="mt-1 text-xs text-muted-foreground">Sprint commitments met</dt>
              </div>
              <div>
                <dd className="text-2xl font-medium tabular-nums tracking-tight">2</dd>
                <dt className="mt-1 text-xs text-muted-foreground">Products built solo — one live, one killed</dt>
              </div>
            </dl>
          </motion.div>
        </div>
      </section>

      {/* ================================================================ */}
      {/* The arc                                                          */}
      {/* ================================================================ */}
      <section className="border-b border-border py-20 md:py-28">
        <div className="container">
          <SectionHeading
            kicker="The arc"
            title="Same platform, three seats."
            intro="Engineer, then Product Owner, then also Scrum Master — all at Amadeus Labs, all on rail distribution. Each move was toward the point where the decision gets made rather than absorbed."
          />

          <ol className="relative">
            {arc.map((stage, i) => (
              <motion.li
                key={stage.stage}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-80px' }}
                transition={{ duration: 0.5, ease, delay: i * 0.06 }}
                className="group relative grid gap-4 border-t border-border py-9 md:grid-cols-[160px_1fr_1.2fr] md:gap-10"
              >
                <div>
                  <p className="text-xs tabular-nums text-muted-foreground">{stage.period}</p>
                </div>

                <div>
                  <h3 className="text-[1.0625rem] font-medium tracking-tight">{stage.stage}</h3>
                  <p className="mt-2 text-[0.9375rem] leading-relaxed text-foreground/70">{stage.thesis}</p>
                </div>

                <p className="text-[0.9375rem] leading-relaxed text-muted-foreground text-pretty">{stage.detail}</p>
              </motion.li>
            ))}
          </ol>
        </div>
      </section>

      {/* ================================================================ */}
      {/* Built from scratch — deployed, mine, openable right now          */}
      {/* ================================================================ */}
      <section className="border-b border-border py-20 md:py-28">
        <div className="container">
          <SectionHeading
            kicker="Built from scratch"
            title="One live, one deliberately killed."
            intro="Domains I own, code I wrote, solo across product, design, build and deploy. The archived one is here on purpose: a demand study that returned a clear no is a better artefact than a concept that was never tested."
            action={
              <Button asChild variant="ghost" size="sm">
                <Link to="/live-products">
                  All products
                  <ArrowRight aria-hidden />
                </Link>
              </Button>
            }
          />

          <div className="grid gap-px overflow-hidden rounded-lg border border-border bg-border sm:grid-cols-2">
            {shipped.map((p, i) => (
              <motion.div
                key={p.name}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.45, ease, delay: i * 0.06 }}
                className="bg-card p-8"
              >
                <div className="flex flex-wrap items-center gap-2.5">
                  <h3 className="text-[1.0625rem] font-medium tracking-tight">{p.name}</h3>
                  <StatusBadge status={p.status} />
                </div>
                {p.handle && (
                  <a
                    href={p.links.demo}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-1 inline-flex items-center gap-1 text-[0.8125rem] text-muted-foreground transition-colors hover:text-foreground"
                  >
                    {p.handle}
                    <ArrowUpRight className="size-3" aria-hidden />
                  </a>
                )}

                <p className="mt-4 text-[0.9375rem] leading-relaxed text-muted-foreground text-pretty">{p.tagline}</p>

                {p.metrics && (
                  <dl className="mt-7 flex flex-wrap gap-x-8 gap-y-4 border-t border-border pt-5">
                    {p.metrics.slice(0, 2).map((m) => (
                      <div key={m.label}>
                        <dd className="text-lg font-medium tabular-nums tracking-tight">{m.value}</dd>
                        <dt className="mt-0.5 text-xs text-muted-foreground">{m.label}</dt>
                      </div>
                    ))}
                  </dl>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ================================================================ */}
      {/* Selected work — the 2-minute test                                */}
      {/* ================================================================ */}
      {caseStudies.length > 0 && (
        <section className="border-b border-border py-20 md:py-28">
          <div className="container">
            <SectionHeading
              kicker="Selected work"
              title="Self-directed product work."
              intro={`These are speculative studies, not shipped products — problems I chose to work through in the open. Each shows the constraint, the option I chose, the options I killed, and what the choice cost. My paid work is ${showExperience ? 'under Experience' : 'on the résumé'}.`}
              action={
                <Button asChild variant="ghost" size="sm">
                  <Link to="/case-studies">
                    All case studies
                    <ArrowRight aria-hidden />
                  </Link>
                </Button>
              }
            />

            <div className="space-y-6">
              {caseStudies.map((entry, i) => (
                <EntryCard key={entry.href} entry={entry} variant="feature" index={i} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ================================================================ */}
      {/* Section map                                                      */}
      {/* ================================================================ */}
      {sectionMap.length > 0 && (
      <section className="border-b border-border py-20 md:py-28">
        <div className="container">
          <SectionHeading
            kicker="What is here"
            title="Working notes, in public."
            intro={
              showExperience
                ? 'Decision records from my actual roles, plus self-directed work on AI product problems. The Experience section is what I was paid to do; everything else is what I chose to think about.'
                : 'Self-directed product work and writing. The résumé covers what I was paid to do; this is what I chose to think about.'
            }
          />

          <div className="grid gap-px overflow-hidden rounded-lg border border-border bg-border sm:grid-cols-2 lg:grid-cols-3">
            {sectionMap.map((c, i) => {
              const Icon = c.icon
              const count = getCollection(c.key).length
              return (
                <motion.div
                  key={c.route}
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: Math.min(i * 0.04, 0.3) }}
                  className="bg-card"
                >
                  <Link to={`/${c.route}`} className="group flex h-full flex-col p-7 transition-colors hover:bg-accent/40">
                    <div className="mb-5 flex items-center justify-between">
                      <Icon className="size-4 text-muted-foreground" aria-hidden />
                      <span className="text-xs tabular-nums text-muted-foreground">{count}</span>
                    </div>
                    <h3 className="text-[0.9375rem] font-medium tracking-tight">{c.label}</h3>
                    <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground text-pretty">
                      {c.navBlurb}
                    </p>
                    <ArrowUpRight
                      className="mt-5 size-4 text-muted-foreground transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      aria-hidden
                    />
                  </Link>
                </motion.div>
              )
            })}
          </div>
        </div>
      </section>
      )}

      {/* ================================================================ */}
      {/* Recently published                                               */}
      {/* ================================================================ */}
      {recent.length > 0 && (
        <section className="py-20 md:py-28">
          <div className="container">
            <SectionHeading
              kicker="Recently published"
              title="The working log."
              intro="New evaluations, experiments and teardowns land here first."
            />
            <div className="border-t border-border">
              {recent.map((entry, i) => (
                <EntryCard key={entry.href} entry={entry} variant="list" index={i} showCollection />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ================================================================ */}
      {/* Closing                                                          */}
      {/* ================================================================ */}
      <section className="pb-8">
        <div className="container">
          <div className={cn('rounded-lg border border-border bg-surface p-10 md:p-14')}>
            <div className="max-w-2xl">
              {showExperience ? (
                <>
                  <h2 className="text-display-md text-balance">If you are hiring, start with the decision records.</h2>
                  <p className="mt-5 text-[0.9375rem] leading-relaxed text-muted-foreground text-pretty">
                    Four roles written as what I decided, what it cost and what I would do differently — rather than a
                    list of responsibilities.
                  </p>
                </>
              ) : (
                <>
                  <h2 className="text-display-md text-balance">If you are hiring, start with the résumé.</h2>
                  <p className="mt-5 text-[0.9375rem] leading-relaxed text-muted-foreground text-pretty">
                    Five years at Amadeus Labs across three rail markets, with the numbers I can walk you through. The
                    products I built solo are the other half of the picture.
                  </p>
                </>
              )}
              <div className="mt-8 flex flex-wrap gap-3">
                <Button asChild>
                  <Link to={showExperience ? '/experience' : '/resume'}>
                    {showExperience ? 'Read the decision records' : 'Read the résumé'}
                    <ArrowRight aria-hidden />
                  </Link>
                </Button>
                <Button asChild variant="outline">
                  <Link to="/contact">Get in touch</Link>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
