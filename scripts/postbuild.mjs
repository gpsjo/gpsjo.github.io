/**
 * Post-build: generate sitemap.xml, rss.xml, robots.txt and the GitHub Pages
 * 404.html SPA fallback — all derived from the MDX frontmatter on disk, so
 * publishing a new file is the only step needed to appear in the feed.
 */
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import matter from 'gray-matter'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const root = path.resolve(__dirname, '..')
const contentDir = path.join(root, 'src', 'content')
const distDir = path.join(root, 'dist')

const SITE_URL = 'https://gpsjo.github.io'
const SITE_NAME = 'Gurpreet Singh'
const SITE_DESC =
  'Product Owner at Amadeus Labs working with SBB on rail distribution. Products built from scratch, case studies and product writing.'

/* ---------------------------------------------------------------------------
 * Visibility. Parsed straight out of src/site.flags.ts so there is exactly one
 * place to edit. Hidden sections are stripped from the sitemap, the RSS feed
 * and the search index, which is what actually keeps them out of Google —
 * hiding them in the UI alone would not.
 * ------------------------------------------------------------------------- */
const flagsSrc = fs.readFileSync(path.join(root, 'src', 'site.flags.ts'), 'utf8')

const REVEAL_ALL = /export const REVEAL_ALL\s*=\s*true/.test(flagsSrc)

function parseStringArray(name) {
  const m = flagsSrc.match(new RegExp(`export const ${name}[^=]*=\\s*\\[([\\s\\S]*?)\\]`))
  if (!m) return []
  return [...m[1].matchAll(/['"]([^'"]+)['"]/g)].map((x) => x[1])
}

const HIDDEN_COLLECTIONS = REVEAL_ALL ? [] : parseStringArray('HIDDEN_COLLECTIONS')
const HIDDEN_PAGES = REVEAL_ALL ? [] : parseStringArray('HIDDEN_PAGES')
const HIDDEN_ENTRIES = REVEAL_ALL ? [] : parseStringArray('HIDDEN_ENTRIES')

/** Directory name in src/content → public route segment. */
const ALL_COLLECTIONS = {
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

const COLLECTIONS = Object.fromEntries(
  Object.entries(ALL_COLLECTIONS).filter(([dir]) => !HIDDEN_COLLECTIONS.includes(dir)),
)

const ALL_STATIC_ROUTES = [
  ['/', 1.0],
  ['/about', 0.9],
  ['/experience', 0.9],
  ['/ai-product-thinking', 0.9],
  ['/case-studies', 0.9],
  ['/evaluations', 0.8],
  ['/experiments', 0.8],
  ['/research', 0.8],
  ['/teardowns', 0.8],
  ['/memos', 0.7],
  ['/artifacts', 0.7],
  ['/writing', 0.8],
  ['/toolkit', 0.6],
  ['/live-products', 0.7],
  ['/resume', 0.8],
  ['/contact', 0.6],
]

/** Hidden URLs — whole sections and individual entries alike. */
const HIDDEN_ROUTES = [
  ...HIDDEN_COLLECTIONS.map((dir) => `/${ALL_COLLECTIONS[dir] ?? dir}`),
  ...HIDDEN_PAGES,
  ...HIDDEN_ENTRIES.map((e) => {
    const [dir, slug] = e.split('/')
    return `/${ALL_COLLECTIONS[dir] ?? dir}/${slug}`
  }),
]

const STATIC_ROUTES = ALL_STATIC_ROUTES.filter(([loc]) => !HIDDEN_ROUTES.includes(loc))

/**
 * YAML parses an unquoted `date: 2026-07-20` into a Date and a quoted one into a
 * string. Normalise so sitemap lastmod and RSS pubDate are stable either way.
 */
function toIsoDay(value) {
  if (!value) return '1970-01-01'
  if (value instanceof Date) return value.toISOString().slice(0, 10)
  return String(value).slice(0, 10)
}

function readEntries() {
  const entries = []
  for (const [dir, route] of Object.entries(COLLECTIONS)) {
    const abs = path.join(contentDir, dir)
    if (!fs.existsSync(abs)) continue
    for (const file of fs.readdirSync(abs)) {
      if (!file.endsWith('.mdx') || file.startsWith('_')) continue
      const slug = file.replace(/\.mdx$/, '')
      if (HIDDEN_ENTRIES.includes(`${dir}/${slug}`)) continue
      const raw = fs.readFileSync(path.join(abs, file), 'utf8')
      const { data, content } = matter(raw)
      if (data.draft === true) continue
      entries.push({
        collection: dir,
        route,
        slug: file.replace(/\.mdx$/, ''),
        url: `${SITE_URL}/${route}/${file.replace(/\.mdx$/, '')}`,
        title: data.title ?? file,
        summary: data.summary ?? '',
        date: toIsoDay(data.date),
        words: content.split(/\s+/).length,
      })
    }
  }
  return entries.sort((a, b) => (a.date < b.date ? 1 : -1))
}

const esc = (s) =>
  String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&apos;')

function writeSitemap(entries) {
  const today = new Date().toISOString().slice(0, 10)
  const urls = [
    ...STATIC_ROUTES.map(([loc, priority]) => ({ loc: `${SITE_URL}${loc === '/' ? '' : loc}`, lastmod: today, priority })),
    ...entries.map((e) => ({ loc: e.url, lastmod: e.date, priority: 0.7 })),
  ]
  const body = urls
    .map(
      (u) =>
        `  <url>\n    <loc>${esc(u.loc)}</loc>\n    <lastmod>${esc(u.lastmod)}</lastmod>\n    <changefreq>weekly</changefreq>\n    <priority>${u.priority}</priority>\n  </url>`,
    )
    .join('\n')
  const out = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${body}\n</urlset>\n`
  fs.writeFileSync(path.join(distDir, 'sitemap.xml'), out)
  return urls.length
}

function writeRss(entries) {
  const items = entries
    .slice(0, 50)
    .map(
      (e) => `    <item>
      <title>${esc(e.title)}</title>
      <link>${esc(e.url)}</link>
      <guid isPermaLink="true">${esc(e.url)}</guid>
      <pubDate>${new Date(e.date).toUTCString()}</pubDate>
      <category>${esc(e.collection)}</category>
      <description>${esc(e.summary)}</description>
    </item>`,
    )
    .join('\n')

  const out = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${esc(SITE_NAME)}</title>
    <link>${SITE_URL}</link>
    <description>${esc(SITE_DESC)}</description>
    <language>en-gb</language>
    <lastBuildDate>${new Date().toUTCString()}</lastBuildDate>
    <atom:link href="${SITE_URL}/rss.xml" rel="self" type="application/rss+xml"/>
${items}
  </channel>
</rss>
`
  fs.writeFileSync(path.join(distDir, 'rss.xml'), out)
  return Math.min(entries.length, 50)
}

function writeRobots() {
  // Belt and braces: hidden routes are already absent from the sitemap, but an
  // explicit Disallow stops a crawler that found the URL some other way.
  const disallow = HIDDEN_ROUTES.map((r) => `Disallow: ${r}\n`).join('')
  fs.writeFileSync(
    path.join(distDir, 'robots.txt'),
    `User-agent: *\nAllow: /\n${disallow}\nSitemap: ${SITE_URL}/sitemap.xml\n`,
  )
}

function writeSpaFallback() {
  const indexPath = path.join(distDir, 'index.html')
  if (!fs.existsSync(indexPath)) return
  const html = fs.readFileSync(indexPath, 'utf8')
  const fallback = html.replace(
    '<div id="root"></div>',
    `<div id="root"></div>\n    <script>sessionStorage.redirect = location.href; location.replace(location.origin + location.pathname.split('/').slice(0, 1).join('/') + '/');</script>`,
  )
  fs.writeFileSync(path.join(distDir, '404.html'), fallback)
  // Tell GitHub Pages not to run the output through Jekyll.
  fs.writeFileSync(path.join(distDir, '.nojekyll'), '')
}

function writeSearchIndex(entries) {
  fs.writeFileSync(
    path.join(distDir, 'search-index.json'),
    JSON.stringify(
      entries.map(({ title, summary, url, collection, date }) => ({ title, summary, url, collection, date })),
      null,
      0,
    ),
  )
}

const entries = readEntries()
if (!fs.existsSync(distDir)) {
  console.error('postbuild: dist/ not found — run vite build first.')
  process.exit(1)
}
const urlCount = writeSitemap(entries)
const itemCount = writeRss(entries)
writeRobots()
writeSpaFallback()
writeSearchIndex(entries)

console.log(
  `postbuild: ${entries.length} content entries · sitemap ${urlCount} urls · rss ${itemCount} items · 404.html + robots.txt written`,
)
if (HIDDEN_ROUTES.length > 0) {
  console.log(`postbuild: ${HIDDEN_ROUTES.length} section(s) hidden — ${HIDDEN_ROUTES.join(', ')}`)
  console.log('postbuild: set REVEAL_ALL = true in src/site.flags.ts to publish them.')
} else {
  console.log('postbuild: REVEAL_ALL is on — every section is published.')
}
