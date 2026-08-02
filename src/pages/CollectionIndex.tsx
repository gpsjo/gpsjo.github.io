import { useMemo, useState } from 'react'
import { useParams } from 'react-router-dom'
import { metaForRoute } from '@/lib/collections'
import { getCollection } from '@/lib/content'
import { PageHeader } from '@/components/PageHeader'
import { EntryCard } from '@/components/EntryCard'
import { useSeo, breadcrumbJsonLd } from '@/lib/seo'
import { cn, unique } from '@/lib/utils'
import { isHiddenCollection } from '@/lib/preview'
import { NotFound } from './NotFound'

/**
 * One component renders eight sections. The only per-section variation is
 * layout density and copy, both of which live in the collection registry.
 */
export function CollectionIndex({ route: routeProp }: { route?: string }) {
  const params = useParams()
  const route = routeProp ?? params.collection ?? ''
  const meta = metaForRoute(route)
  const [activeTag, setActiveTag] = useState<string | null>(null)

  const entries = useMemo(() => (meta ? getCollection(meta.key) : []), [meta])

  const tags = useMemo(
    () => unique(entries.flatMap((e) => e.frontmatter.tags ?? [])).sort((a, b) => a.localeCompare(b)),
    [entries],
  )

  const visible = useMemo(
    () => (activeTag ? entries.filter((e) => e.frontmatter.tags?.includes(activeTag)) : entries),
    [entries, activeTag],
  )

  useSeo({
    title: meta?.title,
    description: meta?.intro,
    path: `/${route}`,
    jsonLd: meta
      ? breadcrumbJsonLd([
          { name: 'Home', path: '/' },
          { name: meta.title, path: `/${route}` },
        ])
      : undefined,
  })

  // Hidden collections (src/site.flags.ts) behave as if they do not exist.
  if (!meta || isHiddenCollection(meta.key)) return <NotFound />

  return (
    <div className="pb-24">
      <PageHeader
        kicker={`${entries.length} ${entries.length === 1 ? 'entry' : 'entries'}`}
        title={meta.title}
        intro={meta.intro}
        disclosure={meta.disclosure}
      />

      <div className="container">
        {tags.length > 2 && (
          <div className="mb-10 flex flex-wrap items-center gap-2 border-b border-border pb-6">
            <button
              onClick={() => setActiveTag(null)}
              className={cn(
                'rounded-full border px-3 py-1 text-xs transition-colors',
                activeTag === null
                  ? 'border-foreground bg-foreground text-background'
                  : 'border-border text-muted-foreground hover:border-foreground/30 hover:text-foreground',
              )}
            >
              All
            </button>
            {tags.map((tag) => (
              <button
                key={tag}
                onClick={() => setActiveTag((t) => (t === tag ? null : tag))}
                className={cn(
                  'rounded-full border px-3 py-1 text-xs transition-colors',
                  activeTag === tag
                    ? 'border-foreground bg-foreground text-background'
                    : 'border-border text-muted-foreground hover:border-foreground/30 hover:text-foreground',
                )}
              >
                {tag}
              </button>
            ))}
          </div>
        )}

        {visible.length === 0 ? (
          <p className="py-16 text-sm text-muted-foreground">
            Nothing published here yet. New entries appear the moment an MDX file lands in this collection.
          </p>
        ) : meta.layout === 'feature' ? (
          <div className="space-y-6">
            {visible.map((entry, i) => (
              <EntryCard key={entry.href} entry={entry} variant="feature" index={i} />
            ))}
          </div>
        ) : meta.layout === 'grid' ? (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {visible.map((entry, i) => (
              <EntryCard key={entry.href} entry={entry} variant="grid" index={i} />
            ))}
          </div>
        ) : (
          <div className="border-t border-border">
            {visible.map((entry, i) => (
              <EntryCard key={entry.href} entry={entry} variant="list" index={i} />
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
