import { Link } from 'react-router-dom'
import { Download, Mail, Printer } from 'lucide-react'
import { awards, capabilities, certifications, education, projects, roles, summary } from '@/data/resume'
import { PageHeader } from '@/components/PageHeader'
import { Button } from '@/components/ui/button'
import { useSeo } from '@/lib/seo'
import { isHiddenHref } from '@/lib/preview'
import { site } from '@/site.config'

/** Cross-links out of the résumé, minus anything hidden by src/site.flags.ts. */
const EVIDENCE_LINKS: [string, string][] = [
  ['Built from scratch', '/live-products'],
  ['Case studies', '/case-studies'],
  ['AI evaluations', '/evaluations'],
  ['Product artifacts', '/artifacts'],
  ['Decision records', '/experience'],
]

export function Resume() {
  const evidenceLinks = EVIDENCE_LINKS.filter(([, href]) => !isHiddenHref(href))

  useSeo({
    title: 'Résumé',
    description: `${site.name} — ${site.role}. Decisions, outcomes and capabilities, with the evidence linked.`,
    path: '/resume',
  })

  return (
    <div className="pb-24">
      <PageHeader
        kicker="Résumé"
        title={site.name}
        intro={summary}
        disclosure="Written to be useful without disclosing anything commercially sensitive. Figures are internal measures I can walk through, not audited numbers."
      >
        <div className="flex flex-wrap gap-2 print:hidden">
          <Button asChild>
            <a href={site.resumeFile} download>
              <Download aria-hidden />
              Download PDF
            </a>
          </Button>
          <Button variant="outline" onClick={() => window.print()}>
            <Printer aria-hidden />
            Print
          </Button>
          <Button asChild variant="ghost">
            <a href={`mailto:${site.email}`}>
              <Mail aria-hidden />
              {site.email}
            </a>
          </Button>
        </div>
      </PageHeader>

      <div className="container">
        <div className="grid gap-16 lg:grid-cols-[minmax(0,1fr)_280px]">
          {/* ---------------------------------------------------------- */}
          {/* Roles                                                       */}
          {/* ---------------------------------------------------------- */}
          <div>
            <h2 className="kicker mb-8">Experience</h2>

            <div className="border-t border-border">
              {roles.map((role) => (
                <article key={`${role.title}-${role.period}`} className="border-b border-border py-9">
                  <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
                    <h3 className="text-[1.0625rem] font-medium tracking-tight">{role.title}</h3>
                    <p className="text-xs tabular-nums text-muted-foreground">{role.period}</p>
                  </div>
                  <p className="mt-1 text-sm text-muted-foreground">
                    {role.org} · {role.context}
                  </p>

                  <p className="mt-4 max-w-measure text-[0.9375rem] leading-relaxed text-foreground/80 text-pretty">
                    {role.scope}
                  </p>

                  <ul className="mt-5 space-y-3">
                    {role.highlights.map((h) => (
                      <li key={h} className="flex gap-3 text-[0.9375rem] leading-relaxed text-muted-foreground">
                        <span className="mt-2.5 size-1 shrink-0 rounded-full bg-muted-foreground/50" aria-hidden />
                        <span className="text-pretty">{h}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>

            {projects.length > 0 && (
              <>
                <h2 className="kicker mb-6 mt-14">Built from scratch</h2>
                <div className="border-t border-border">
                  {projects.map((p) => (
                    <div key={p.name} className="border-b border-border py-5">
                      <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
                        <p className="text-[0.9375rem] font-medium">
                          {p.name}{' '}
                          <a
                            href={p.url}
                            target="_blank"
                            rel="noreferrer"
                            className="font-normal text-muted-foreground link-underline"
                          >
                            {p.handle}
                          </a>
                        </p>
                        <p className="text-xs tabular-nums text-muted-foreground">{p.period}</p>
                      </div>
                      <p className="mt-1.5 max-w-measure text-sm leading-relaxed text-muted-foreground text-pretty">
                        {p.note}
                      </p>
                    </div>
                  ))}
                </div>
              </>
            )}

            <h2 className="kicker mb-6 mt-14">Education</h2>
            <div className="border-t border-border">
              {education.map((e) => (
                <div key={e.qualification} className="flex flex-wrap justify-between gap-x-6 gap-y-1 border-b border-border py-5">
                  <div>
                    <p className="text-[0.9375rem] font-medium">{e.qualification}</p>
                    <p className="mt-0.5 text-sm text-muted-foreground">{e.institution}</p>
                    {e.note && <p className="mt-1 text-sm text-muted-foreground">{e.note}</p>}
                  </div>
                  <p className="text-xs tabular-nums text-muted-foreground">{e.period}</p>
                </div>
              ))}
            </div>

            {certifications.length > 0 && (
              <>
                <h2 className="kicker mb-6 mt-14">Certifications</h2>
                <div className="border-t border-border">
                  {certifications.map((c) => (
                    <div key={c.name} className="flex justify-between gap-6 border-b border-border py-4">
                      <p className="text-[0.9375rem]">
                        {c.name} <span className="text-muted-foreground">· {c.issuer}</span>
                      </p>
                      <p className="text-xs tabular-nums text-muted-foreground">{c.year}</p>
                    </div>
                  ))}
                </div>
              </>
            )}

            {awards.length > 0 && (
              <>
                <h2 className="kicker mb-6 mt-14">Recognition</h2>
                <div className="border-t border-border">
                  {awards.map((a) => (
                    <div key={a.name} className="border-b border-border py-4">
                      <p className="text-[0.9375rem] font-medium">{a.name}</p>
                      <p className="mt-0.5 max-w-measure text-sm leading-relaxed text-muted-foreground">{a.note}</p>
                    </div>
                  ))}
                </div>
              </>
            )}
          </div>

          {/* ---------------------------------------------------------- */}
          {/* Sidebar                                                     */}
          {/* ---------------------------------------------------------- */}
          <aside className="space-y-10">
            {capabilities.map((c) => (
              <div key={c.group}>
                <h2 className="kicker mb-4">{c.group}</h2>
                <ul className="flex flex-wrap gap-1.5">
                  {c.items.map((item) => (
                    <li
                      key={item}
                      className="rounded-full border border-border px-2.5 py-1 text-[0.6875rem] text-muted-foreground"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}

            {evidenceLinks.length > 0 && (
              <div className="rounded-lg border border-border bg-surface p-6 print:hidden">
                <h2 className="text-[0.9375rem] font-medium tracking-tight">The evidence</h2>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  A résumé asserts. The rest of this site demonstrates.
                </p>
                <ul className="mt-4 space-y-2 text-sm">
                  {evidenceLinks.map(([label, href]) => (
                    <li key={href}>
                      <Link to={href} className="text-muted-foreground transition-colors hover:text-foreground">
                        {label} →
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <div className="text-sm text-muted-foreground">
              <p>{site.location}</p>
              <p className="mt-1">
                <a href={site.socials.linkedin} target="_blank" rel="noreferrer" className="link-underline">
                  LinkedIn
                </a>
                {' · '}
                <a href={site.socials.github} target="_blank" rel="noreferrer" className="link-underline">
                  GitHub
                </a>
              </p>
            </div>
          </aside>
        </div>
      </div>
    </div>
  )
}
