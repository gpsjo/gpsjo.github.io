import { motion } from 'framer-motion'
import { depthLegend, toolkit, type Depth } from '@/data/toolkit'
import { PageHeader } from '@/components/PageHeader'
import { useSeo } from '@/lib/seo'
import { isHiddenPage } from '@/lib/preview'
import { cn } from '@/lib/utils'
import { NotFound } from './NotFound'

const depthStyle: Record<Depth, string> = {
  Daily: 'bg-foreground text-background',
  Weekly: 'bg-foreground/12 text-foreground',
  Project: 'bg-muted text-muted-foreground',
  Evaluated: 'border border-border text-muted-foreground',
}

export function Toolkit() {
  useSeo({
    title: 'Toolkit',
    description:
      'The tools I use, what each one is actually for, and how deep the usage goes — including the ones I assessed and did not adopt.',
    path: '/toolkit',
  })

  // Hidden page (src/site.flags.ts) behaves as if it does not exist.
  if (isHiddenPage('/toolkit')) return <NotFound />

  return (
    <div className="pb-24">
      <PageHeader
        kicker="Toolkit"
        title="What I use, and what for."
        intro="A logo wall proves nothing. Each tool here says what job it does and how deep the usage actually goes — including the ones I evaluated properly and chose not to adopt."
      >
        <ul className="flex flex-wrap gap-x-6 gap-y-2">
          {(Object.keys(depthLegend) as Depth[]).map((d) => (
            <li key={d} className="flex items-center gap-2 text-xs text-muted-foreground">
              <span className={cn('rounded-full px-2 py-0.5 text-[0.625rem] font-medium', depthStyle[d])}>{d}</span>
              {depthLegend[d]}
            </li>
          ))}
        </ul>
      </PageHeader>

      <div className="container space-y-16">
        {toolkit.map((group, gi) => (
          <section key={group.id} id={group.id}>
            <div className="mb-7 max-w-2xl">
              <p className="kicker mb-3">{String(gi + 1).padStart(2, '0')}</p>
              <h2 className="text-display-md text-balance">{group.label}</h2>
              <p className="mt-3 text-[0.9375rem] leading-relaxed text-muted-foreground text-pretty">{group.intro}</p>
            </div>

            <ul className="border-t border-border">
              {group.tools.map((tool, i) => (
                <motion.li
                  key={tool.name}
                  initial={{ opacity: 0, y: 8 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-40px' }}
                  transition={{ duration: 0.35, delay: Math.min(i * 0.03, 0.2) }}
                  className="grid gap-2 border-b border-border py-5 sm:grid-cols-[180px_1fr_auto] sm:items-baseline sm:gap-8"
                >
                  <p className="text-[0.9375rem] font-medium tracking-tight">{tool.name}</p>

                  <div className="min-w-0">
                    <p className="text-[0.9375rem] leading-relaxed text-muted-foreground text-pretty">{tool.usedFor}</p>
                    {tool.note && (
                      <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground/70 text-pretty">{tool.note}</p>
                    )}
                  </div>

                  <span
                    className={cn(
                      'justify-self-start rounded-full px-2.5 py-0.5 text-[0.625rem] font-medium sm:justify-self-end',
                      depthStyle[tool.depth],
                    )}
                  >
                    {tool.depth}
                  </span>
                </motion.li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </div>
  )
}
