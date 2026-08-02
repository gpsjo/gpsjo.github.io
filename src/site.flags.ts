/**
 * ═══════════════════════════════════════════════════════════════════════════
 *  VISIBILITY SWITCH
 * ═══════════════════════════════════════════════════════════════════════════
 *
 *  TO SHOW EVERYTHING AGAIN, CHANGE ONE WORD:
 *
 *      export const REVEAL_ALL = true
 *
 *  Commit, push, done. Nothing else in the codebase needs touching — the nav,
 *  the home page, the indexes, the sitemap, the RSS feed and the search index
 *  all read this file.
 *
 *  ── Or, without deploying anything ─────────────────────────────────────────
 *
 *  Visit  https://gpsjo.github.io/?preview=<PREVIEW_KEY>  (key is below).
 *  That unlocks every hidden section in *your browser only* and remembers it.
 *  A small "Preview mode" bar appears at the top so you always know it is on.
 *
 *  Visit  https://gpsjo.github.io/?preview=off  to lock it again.
 *
 *  Nobody else sees anything: hidden pages are stripped from the nav, from
 *  every listing, and from the sitemap, RSS feed and search index, so search
 *  engines will not surface them either.
 *
 * ═══════════════════════════════════════════════════════════════════════════
 */

/** The switch. `true` reveals everything for everyone. */
export const REVEAL_ALL = false

/**
 * Your private unlock key. Change it to anything; it is only a soft secret —
 * it keeps hidden work out of sight, it is not a security boundary. Do not put
 * anything here you would genuinely mind a determined person reading.
 */
export const PREVIEW_KEY = 'gps-open-sesame'

/**
 * Collections hidden while REVEAL_ALL is false.
 * Keys must match COLLECTION_KEYS in src/lib/content.ts.
 * Delete a line to bring that one section back on its own.
 */
export const HIDDEN_COLLECTIONS: string[] = [
  'experience', // the decision records
  'evaluations',
  'experiments',
  'research',
  'teardowns',
  'memos',
  'artifacts',
  'thinking', // route is /ai-product-thinking
]

/** Standalone pages hidden while REVEAL_ALL is false. Route paths, with the leading slash. */
export const HIDDEN_PAGES: string[] = ['/toolkit']

/**
 * Individual entries hidden while REVEAL_ALL is false, as "<content dir>/<filename without .mdx>".
 * Use this to drop one piece without hiding its whole collection.
 *
 * A hidden entry disappears from its index, the home page, tag lists, "related"
 * rails, the RSS feed, the sitemap and the search index; its own URL 404s.
 * Delete a line to bring that one piece back.
 */
export const HIDDEN_ENTRIES: string[] = [
  'case-studies/ai-career-agent', // AI Resume & Career Agent
  'case-studies/ai-meeting-intelligence',
  'case-studies/ai-inventory-intelligence-platform',
]

/**
 * Route segments derived from the above, used by the nav filter and the
 * postbuild script. Keep in sync with ROUTE_FOR_COLLECTION in lib/content.ts.
 */
const routeForCollection = (c: string) => (c === 'thinking' ? 'ai-product-thinking' : c)

export const HIDDEN_ROUTES: string[] = [
  ...HIDDEN_COLLECTIONS.map((c) => `/${routeForCollection(c)}`),
  ...HIDDEN_PAGES,
  ...HIDDEN_ENTRIES.map((e) => {
    const [collection, slug] = e.split('/')
    return `/${routeForCollection(collection)}/${slug}`
  }),
]
