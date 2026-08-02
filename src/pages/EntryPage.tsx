import { MDXProvider } from '@mdx-js/react'
import { Link, useParams } from 'react-router-dom'
import { ArrowLeft, ArrowUpRight } from 'lucide-react'
import { metaForRoute } from '@/lib/collections'
import { getEntry, relatedTo } from '@/lib/content'
import { mdxComponents } from '@/components/content/MdxComponents'
import { TableOfContents, ReadingProgress } from '@/components/content/TableOfContents'
import { StatusBadge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { articleJsonLd, breadcrumbJsonLd, useSeo } from '@/lib/seo'
import { formatDate } from '@/lib/utils'
import { NotFound } from './NotFound'

export function EntryPage({ route: routeProp }: { route?: string }) {
  const params = useParams()
  const route = routeProp ?? params.collection ?? ''
  const slug = params.slug ?? ''
  const meta = metaForRoute(route)
  const entry = meta ? getEntry(meta.key, slug) : undefined

  useSeo({
    title: entry?.frontmatter.title,
    description: entry?.frontmatter.summary,
    path: entry?.href,
    type: 'article',
    publishedTime: entry?.frontmatter.date,
    tags: entry?.frontmatter.tags,
    noindex: !entry,
    jsonLd:
      entry && meta
        ? {
            '@context': 'https://schema.org',
            '@graph': [
              articleJsonLd({
                title: entry.frontmatter.title,
                description: entry.frontmatter.summary,
                path: entry.href,
                datePublished: entry.frontmatter.date,
                tags: entry.frontmatter.tags,
                wordCount: entry.wordCount,
              }),
              breadcrumbJsonLd([
                { name: 'Home', path: '/' },
                { name: meta.title, path: `/${meta.route}` },
                { name: entry.frontmatter.title, path: entry.href },
              ]),
            ],
          }
        : undefined,
  })

  if (!meta || !entry) return <NotFound />

  const { frontmatter: fm, Component } = entry
  const related = relatedTo(entry, 3)

  return (
    <article className="pb-24">
      <ReadingProgress />

      {/* ---------------------------------------------------------------- */}
      {/* Header                                                           */}
      {/* ---------------------------------------------------------------- */}
      <header className="container pt-12 md:pt-16">
        <Link
          to={`/${meta.route}`}
          className="inline-flex items-center gap-1.5 text-[0.8125rem] text-muted-foreground transition-colors hover:text-foreground"
        >
          <ArrowLeft className="size-3.5" aria-hidden />
          {meta.label}
        </Link>

        <div className="mt-8 max-w-4xl">
          <div className="mb-5 flex flex-wrap items-center gap-3 text-xs text-muted-foreground">
            <StatusBadge status={fm.status} />
            <time dateTime={fm.date} className="tabular-nums">
              {formatDate(fm.date)}
            </time>
            <span aria-hidden>·</span>
            <span className="tabular-nums">{entry.readingMinutes} min read</span>
            {fm.domain && (
              <>
                <span aria-hidden>·</span>
                <span>{fm.domain}</span>
              </>
            )}
          </div>

          <h1 className="text-display-lg text-balance">{fm.title}</h1>
          <p className="mt-6 max-w-measure text-lg leading-relaxed text-muted-foreground text-pretty">{fm.summary}</p>

          {fm.takeaway && (
            <p className="mt-6 max-w-measure border-l-2 border-foreground/30 pl-5 text-[1.0625rem] leading-relaxed">
              {fm.takeaway}
            </p>
          )}

          {(fm.role || fm.timeframe || fm.stack) && (
            <dl className="mt-9 grid gap-x-10 gap-y-4 border-t border-border pt-7 text-sm sm:grid-cols-3">
              {fm.role && (
                <div>
                  <dt className="kicker mb-1.5">Role</dt>
                  <dd>{fm.role}</dd>
                </div>
              )}
              {fm.timeframe && (
                <div>
                  <dt className="kicker mb-1.5">Timeframe</dt>
                  <dd>{fm.timeframe}</dd>
                </div>
              )}
              {fm.stack && fm.stack.length > 0 && (
                <div>
                  <dt className="kicker mb-1.5">Stack</dt>
                  <dd className="text-muted-foreground">{fm.stack.join(' · ')}</dd>
                </div>
              )}
            </dl>
          )}

          {fm.links && fm.links.length > 0 && (
            <div className="mt-7 flex flex-wrap gap-2">
              {fm.links.map((l) => (
                <Button key={l.href} asChild variant="outline" size="sm">
                  <a href={l.href} target="_blank" rel="noreferrer">
                    {l.label}
                    <ArrowUpRight aria-hidden />
                  </a>
                </Button>
              ))}
            </div>
          )}
        </div>
      </header>

      {/* ---------------------------------------------------------------- */}
      {/* Body + sticky contents                                           */}
      {/* ---------------------------------------------------------------- */}
      <div className="container mt-14">
        <div className="grid gap-14 lg:grid-cols-[minmax(0,1fr)_220px] lg:gap-16">
          <div id="article-body" className="prose dark:prose-invert min-w-0 max-w-prose">
            <MDXProvider components={mdxComponents}>
              <Component components={mdxComponents} />
            </MDXProvider>
          </div>

          <aside className="hidden lg:block">
            <div className="sticky top-28">
              <TableOfContents />

              {fm.tags && fm.tags.length > 0 && (
                <div className="mt-10 border-t border-border pt-6">
                  <p className="kicker mb-3">Tags</p>
                  <ul className="flex flex-wrap gap-1.5">
                    {fm.tags.map((t) => (
                      <li key={t} className="rounded-full border border-border px-2.5 py-0.5 text-[0.6875rem] text-muted-foreground">
                        {t}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </aside>
        </div>
      </div>

      {/* ---------------------------------------------------------------- */}
      {/* Related                                                          */}
      {/* ---------------------------------------------------------------- */}
      {related.length > 0 && (
        <section className="container mt-24 border-t border-border pt-14">
          <p className="kicker mb-8">Related</p>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((r) => (
              <Link
                key={r.href}
                to={r.href}
                className="group rounded-lg border border-border bg-card p-5 transition-colors hover:border-foreground/20"
              >
                <p className="kicker mb-3">{metaForRoute(r.href.split('/')[1])?.label}</p>
                <p className="text-[0.9375rem] font-medium leading-snug tracking-tight text-balance">
                  {r.frontmatter.title}
                </p>
                <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-muted-foreground">{r.frontmatter.summary}</p>
              </Link>
            ))}
          </div>
        </section>
      )}
    </article>
  )
}
