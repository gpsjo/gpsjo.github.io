import { Calendar, Github, Linkedin, Mail } from 'lucide-react'
import { PageHeader } from '@/components/PageHeader'
import { useSeo } from '@/lib/seo'
import { site } from '@/site.config'

const channels = [
  {
    icon: Mail,
    label: 'Email',
    value: site.email,
    href: `mailto:${site.email}`,
    note: 'Best for anything substantive. I read everything and reply to most things within a couple of days.',
  },
  {
    icon: Linkedin,
    label: 'LinkedIn',
    value: 'in/gpsjo',
    href: site.socials.linkedin,
    note: 'Fine for a first hello. Slower than email.',
  },
  {
    icon: Github,
    label: 'GitHub',
    value: 'gpsjo',
    href: site.socials.github,
    note: 'Prototypes, evaluation harnesses and the source of this site.',
  },
]

/** What I would actually like to hear about — specificity gets better inbound. */
const wants = [
  'Product roles in enterprise or regulated domains, where the cost of a wrong answer is operational',
  'Rail distribution, OSDM and anything to do with multi-market standardisation',
  'AI product problems where the hard part is evaluation, trust or workflow design rather than the model',
  'Disagreement with anything written here, ideally with a counter-example',
]

export function Contact() {
  useSeo({
    title: 'Contact',
    description: `Get in touch with ${site.name} about product roles, rail distribution and AI product work.`,
    path: '/contact',
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'ContactPage',
      mainEntity: { '@type': 'Person', name: site.name, email: site.email, url: site.url },
    },
  })

  return (
    <div className="pb-24">
      <PageHeader
        kicker="Contact"
        title="Say something specific and I will reply properly."
        intro="I am most useful in a conversation about a concrete problem — a workflow that resists automation, an evaluation that keeps producing the wrong answer, a product decision where the trade-off is not obvious."
      />

      <div className="container">
        <div className="grid gap-14 lg:grid-cols-[1.2fr_1fr]">
          <ul className="border-t border-border">
            {channels.map((c) => {
              const Icon = c.icon
              return (
                <li key={c.label}>
                  <a
                    href={c.href}
                    target={c.href.startsWith('mailto') ? undefined : '_blank'}
                    rel="noreferrer"
                    className="group flex gap-5 border-b border-border py-7 transition-colors"
                  >
                    <Icon className="mt-0.5 size-4 shrink-0 text-muted-foreground" aria-hidden />
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-baseline gap-x-3">
                        <span className="text-[0.9375rem] font-medium tracking-tight">{c.label}</span>
                        <span className="text-sm text-muted-foreground transition-colors group-hover:text-foreground">
                          {c.value}
                        </span>
                      </div>
                      <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground text-pretty">{c.note}</p>
                    </div>
                  </a>
                </li>
              )
            })}

            {site.calendar && (
              <li>
                <a
                  href={site.calendar}
                  target="_blank"
                  rel="noreferrer"
                  className="group flex gap-5 border-b border-border py-7"
                >
                  <Calendar className="mt-0.5 size-4 shrink-0 text-muted-foreground" aria-hidden />
                  <div>
                    <span className="text-[0.9375rem] font-medium tracking-tight">Book a call</span>
                    <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                      Thirty minutes, no agenda required.
                    </p>
                  </div>
                </a>
              </li>
            )}
          </ul>

          <div className="rounded-lg border border-border bg-surface p-7">
            <h2 className="text-[0.9375rem] font-medium tracking-tight">What I would like to hear about</h2>
            <ul className="mt-5 space-y-4">
              {wants.map((w) => (
                <li key={w} className="flex gap-3 text-[0.9375rem] leading-relaxed text-muted-foreground">
                  <span className="mt-2.5 size-1 shrink-0 rounded-full bg-muted-foreground/50" aria-hidden />
                  <span className="text-pretty">{w}</span>
                </li>
              ))}
            </ul>

            <p className="mt-7 border-t border-border pt-5 text-sm leading-relaxed text-muted-foreground">
              Based in {site.location}. Open to remote and hybrid.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
