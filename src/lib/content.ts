import type { ComponentType } from 'react'
import { isHiddenCollection, isHiddenEntry } from './preview'

/**
 * Content engine.
 *
 * Every piece of writing on this site is an MDX file under src/content/<collection>/.
 * This module turns that directory into a typed, sorted, queryable index at build
 * time — no CMS, no fetch, no runtime cost beyond the import graph Vite already builds.
 *
 * Adding a new entry = adding a file. Nothing else needs to change.
 */

/**
 * Provenance. "Shipped"/"Live" mean it ran in production as part of paid work.
 * "Speculative" means the scenario and any numbers in it are illustrative — a
 * worked exercise, not a measured result. Nothing should read as more real than it is.
 */
export type EntryStatus =
  | 'Shipped'
  | 'Live'
  | 'In progress'
  | 'Concept'
  | 'Ongoing'
  | 'Speculative'
  | 'Planned'
  | 'Archived'

export interface Frontmatter {
  title: string
  summary: string
  date: string
  /** Honest provenance. Rendered as a badge so nothing reads as more real than it is. */
  status?: EntryStatus
  tags?: string[]
  /** Pins an entry to the top of its index and surfaces it on the home page. */
  featured?: boolean
  /** Excluded from indexes, feeds and the sitemap. */
  draft?: boolean
  /** Sort key for reference-style collections (thinking topics, experience). */
  order?: number
  /** Case-study / project metadata. */
  role?: string
  timeframe?: string
  domain?: string
  stack?: string[]
  /** Headline numbers rendered in the entry header. */
  metrics?: { label: string; value: string; note?: string }[]
  /** Related entry slugs, e.g. "case-studies/ai-delay-repay-assistant". */
  related?: string[]
  /** External links shown as buttons in the header. */
  links?: { label: string; href: string }[]
  /** Optional one-line takeaway used in cards and previews. */
  takeaway?: string
  /** Evaluation-specific. */
  models?: string[]
  /** Experiment-specific. */
  hypothesis?: string
  verdict?: 'Confirmed' | 'Rejected' | 'Partially confirmed' | 'Inconclusive'
}

export interface Entry {
  collection: CollectionKey
  slug: string
  /** Route path, e.g. "/case-studies/ai-delay-repay-assistant". */
  href: string
  frontmatter: Frontmatter
  Component: ComponentType<{ components?: Record<string, unknown> }>
  wordCount: number
  readingMinutes: number
}

export const COLLECTION_KEYS = [
  'case-studies',
  'evaluations',
  'experiments',
  'research',
  'teardowns',
  'memos',
  'artifacts',
  'writing',
  'thinking',
  'experience',
] as const

export type CollectionKey = (typeof COLLECTION_KEYS)[number]

/** Directory name → public route segment. Only differs where the URL reads better. */
export const ROUTE_FOR_COLLECTION: Record<CollectionKey, string> = {
  'case-studies': 'case-studies',
  evaluations: 'evaluations',
  experiments: 'experiments',
  research: 'research',
  teardowns: 'teardowns',
  memos: 'memos',
  artifacts: 'artifacts',
  writing: 'writing',
  thinking: 'ai-product-thinking',
  experience: 'experience',
}

export const COLLECTION_FOR_ROUTE: Record<string, CollectionKey> = Object.fromEntries(
  Object.entries(ROUTE_FOR_COLLECTION).map(([k, v]) => [v, k as CollectionKey]),
) as Record<string, CollectionKey>

type MdxModule = {
  default: ComponentType<{ components?: Record<string, unknown> }>
  frontmatter?: Partial<Frontmatter>
}

const modules = import.meta.glob<MdxModule>('../content/**/*.mdx', { eager: true })
const rawSources = import.meta.glob('../content/**/*.mdx', { eager: true, query: '?raw', import: 'default' }) as Record<
  string,
  string
>

/**
 * Reading time is a credibility signal on a long case study, so this counts the
 * prose that a reader actually reads — including the text inside component props.
 *
 * Naively stripping whole JSX elements (`/<[^>]+>/`) throws away the body of every
 * <Decision>, <Framework> and <TradeOffs>, which on a component-heavy study is
 * roughly half the words. Instead: drop frontmatter, code fences and MDX comments,
 * then remove only tag names and syntax characters and keep everything else.
 */
function countWords(source: string | undefined) {
  if (!source) return 0
  const body = source
    .replace(/^---[\s\S]*?---/, ' ') // frontmatter
    .replace(/```[\s\S]*?```/g, ' ') // fenced code
    .replace(/\{\/\*[\s\S]*?\*\/\}/g, ' ') // MDX comments
    .replace(/<\/?[A-Za-z][\w.-]*/g, ' ') // opening and closing tag names
    .replace(/[<>{}[\]=/|"'`]/g, ' ') // residual JSX and table syntax
  return body.split(/\s+/).filter(Boolean).length
}

function parsePath(filePath: string) {
  // "../content/case-studies/ai-delay-repay-assistant.mdx"
  const parts = filePath.split('/')
  const file = parts[parts.length - 1]
  const dir = parts[parts.length - 2]
  return { dir, slug: file.replace(/\.mdx$/, ''), file }
}

function build(): Entry[] {
  const out: Entry[] = []

  for (const [filePath, mod] of Object.entries(modules)) {
    const { dir, slug, file } = parsePath(filePath)

    // Underscore prefix = template or partial. Never published.
    if (dir.startsWith('_') || file.startsWith('_')) continue
    if (!(COLLECTION_KEYS as readonly string[]).includes(dir)) continue

    const fm = mod.frontmatter
    if (!fm?.title) {
      if (import.meta.env.DEV) console.warn(`[content] ${filePath} has no title in frontmatter — skipped`)
      continue
    }
    if (fm.draft && !import.meta.env.DEV) continue

    const collection = dir as CollectionKey
    const wordCount = countWords(rawSources[filePath])

    out.push({
      collection,
      slug,
      href: `/${ROUTE_FOR_COLLECTION[collection]}/${slug}`,
      frontmatter: {
        summary: '',
        date: '1970-01-01',
        ...fm,
        title: fm.title,
      } as Frontmatter,
      Component: mod.default,
      wordCount,
      // If the raw glob ever stops resolving, fall back to a sane default
      // rather than showing "1 min" on a 3,000-word case study.
      readingMinutes: wordCount > 0 ? Math.max(1, Math.round(wordCount / 225)) : 6,
    })
  }

  return out
}

/**
 * Everything published *and currently visible*. Collections and individual
 * entries listed in src/site.flags.ts are filtered out here, which is the
 * single choke point — indexes, the home page, tags, "related" rails, the
 * footer count and the search index all derive from this array, so hiding
 * something hides it everywhere at once.
 */
export const allEntries: Entry[] = build().filter(
  (e) => !isHiddenCollection(e.collection) && !isHiddenEntry(e.collection, e.slug),
)

const byDateDesc = (a: Entry, b: Entry) => (a.frontmatter.date < b.frontmatter.date ? 1 : -1)

const byOrderThenDate = (a: Entry, b: Entry) => {
  const ao = a.frontmatter.order ?? 999
  const bo = b.frontmatter.order ?? 999
  if (ao !== bo) return ao - bo
  return byDateDesc(a, b)
}

/** Collections that read as a reference shelf rather than a feed. */
const ORDERED_COLLECTIONS: CollectionKey[] = ['thinking', 'experience']

export function getCollection(key: CollectionKey): Entry[] {
  const entries = allEntries.filter((e) => e.collection === key)
  const sorted = entries.sort(ORDERED_COLLECTIONS.includes(key) ? byOrderThenDate : byDateDesc)
  // Featured entries float to the top of feed-style collections.
  if (ORDERED_COLLECTIONS.includes(key)) return sorted
  return [...sorted.filter((e) => e.frontmatter.featured), ...sorted.filter((e) => !e.frontmatter.featured)]
}

export function getEntry(key: CollectionKey, slug: string): Entry | undefined {
  return allEntries.find((e) => e.collection === key && e.slug === slug)
}

export function getEntryByPath(pathish: string): Entry | undefined {
  const [route, slug] = pathish.replace(/^\//, '').split('/')
  const key = COLLECTION_FOR_ROUTE[route]
  if (!key || !slug) return undefined
  return getEntry(key, slug)
}

/** Newest across everything — powers the home page and the "recently published" rail. */
export function latest(count = 6, exclude: CollectionKey[] = ['experience', 'thinking']): Entry[] {
  return allEntries
    .filter((e) => !exclude.includes(e.collection))
    .sort(byDateDesc)
    .slice(0, count)
}

export function featured(count = 3): Entry[] {
  return allEntries
    .filter((e) => e.frontmatter.featured && e.collection !== 'experience')
    .sort(byDateDesc)
    .slice(0, count)
}

export function allTags(): { tag: string; count: number }[] {
  const counts = new Map<string, number>()
  for (const e of allEntries) {
    for (const t of e.frontmatter.tags ?? []) counts.set(t, (counts.get(t) ?? 0) + 1)
  }
  return [...counts.entries()]
    .map(([tag, count]) => ({ tag, count }))
    .sort((a, b) => b.count - a.count || a.tag.localeCompare(b.tag))
}

export function byTag(tag: string): Entry[] {
  return allEntries.filter((e) => e.frontmatter.tags?.includes(tag)).sort(byDateDesc)
}

/** Explicit `related` frontmatter first, then same-tag fallback. */
export function relatedTo(entry: Entry, count = 3): Entry[] {
  const explicit = (entry.frontmatter.related ?? [])
    .map((p) => getEntryByPath(p))
    .filter((e): e is Entry => Boolean(e))

  if (explicit.length >= count) return explicit.slice(0, count)

  const tags = new Set(entry.frontmatter.tags ?? [])
  const scored = allEntries
    .filter((e) => e.href !== entry.href && !explicit.some((x) => x.href === e.href) && e.collection !== 'experience')
    .map((e) => ({ e, score: (e.frontmatter.tags ?? []).filter((t) => tags.has(t)).length }))
    .filter((x) => x.score > 0)
    .sort((a, b) => b.score - a.score || byDateDesc(a.e, b.e))
    .map((x) => x.e)

  return [...explicit, ...scored].slice(0, count)
}

export function collectionStats() {
  const words = allEntries.reduce((sum, e) => sum + e.wordCount, 0)
  return {
    entries: allEntries.length,
    words,
    caseStudies: allEntries.filter((e) => e.collection === 'case-studies').length,
    evaluations: allEntries.filter((e) => e.collection === 'evaluations').length,
    experiments: allEntries.filter((e) => e.collection === 'experiments').length,
  }
}
