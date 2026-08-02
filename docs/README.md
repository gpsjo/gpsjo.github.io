# gpsjo.github.io

An AI product management operating system. Not a portfolio template — a publishing
system designed to accumulate case studies, model evaluations, experiments, research,
teardowns, strategy memos and product artifacts over several years.

**Publishing is one step: add an MDX file.** Indexes, routing, tag filters, the RSS
feed, the sitemap, the search index and the footer word count all derive from
frontmatter at build time.

> This lives in `docs/` because the repository's root `README.md` and `.gitignore`
> could not be written during scaffolding (file permission). Copy this file to the
> repository root when convenient.

---

## Getting started

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # typecheck + build + generate feeds
npm run preview    # serve the production build locally
```

### First five minutes

1. **`src/site.config.ts`** — name, URL, email, socials, positioning line, and the
   four-stage career arc shown on the home page. Everything else reads from here.
2. **`src/data/resume.ts`** — replace every `[bracketed]` placeholder. These are
   deliberate: the résumé page tells the reader they are unverified placeholders, so
   an unfinished state is honest rather than embarrassing. Fill them or delete them.
3. **`src/data/live-products.ts`** — replace the single seed entry as you ship things.
4. **`src/data/toolkit.ts`** — adjust the depth ratings so they are true.
5. **`src/data/thinking-map.ts`** — the 26-topic taxonomy. Topics without a matching
   MDX file render as visible gaps, which is intentional.

---

## Writing content

```bash
npm run new -- case-study "AI Delay Repay Assistant"
npm run new -- evaluation "Comparing retrieval strategies"
npm run new -- teardown "Perplexity"
```

Types: `case-study`, `evaluation`, `experiment`, `research`, `teardown`, `memo`,
`artifact`, `essay`, `thinking`, `experience`.

Each scaffolds from `src/content/_templates/`, which encode the editorial standard —
provenance callout, decision blocks with real costs, thresholds set before results,
a "when not to use AI" section, and a reflection that admits something.

New files are created with `draft: true`. Drafts render in dev and are excluded from
indexes, the sitemap and the feed in production. Remove the flag to publish.

### Frontmatter

| Field | Required | Notes |
|---|---|---|
| `title` | yes | |
| `summary` | yes | Two sentences. Used on cards, in search, in the feed. |
| `date` | yes | `YYYY-MM-DD`. Drives sort order. |
| `status` | — | `Shipped` · `Live` · `In progress` · `Concept` · `Ongoing`. Renders as a provenance badge. |
| `takeaway` | — | One quotable line. Shown under the summary. |
| `tags` | — | Powers the tag filter and the related-entry fallback. |
| `featured` | — | Floats to the top of its index and onto the home page. |
| `draft` | — | Dev-only. |
| `order` | — | Sort key for `thinking` and `experience`. |
| `metrics` | — | `[{ label, value, note }]`. Rendered in the entry header. |
| `related` | — | `['case-studies/some-slug']`. Falls back to shared tags. |
| `role`, `timeframe`, `domain`, `stack`, `links` | — | Case-study and project metadata. |
| `verdict` | — | Experiments: `Confirmed` · `Rejected` · `Partially confirmed` · `Inconclusive`. |

### Components available inside MDX

No imports needed — they are injected via the MDX provider.

**Product thinking:** `<Decision>` `<TradeOffs>` `<Framework>` `<Metrics>`
`<BeforeAfter>` `<WhenNotToUseAI>`

**Editorial:** `<Callout type="note|insight|warning|risk|decision">` `<Pull>`
`<Marker>` `<Split>` `<Figure>`

**Visual:** `<Mermaid>` `<BarChart>` `<LineChart>` `<RadarChart>` `<ScoreBars>`
`<Wireframe>` `<Placeholder>`

```mdx
<Decision
  id="D-01"
  question="Should the system reject a claim without a human?"
  chose="No. Auto-approval only."
  rejected={['Full autonomy above a high threshold', 'Auto-reject on hard failures']}
  because="The error costs are asymmetric and the asymmetry does not shrink with model quality."
  cost="~20% of automatable volume stays manual."
  revisitWhen="False-rejection cost stops being asymmetric."
/>
```

Mermaid and Recharts are lazy-loaded, so a page with no diagram never downloads the
parser. `<ScoreBars>` is pure CSS — prefer it for simple comparisons.

### Adding a new collection

1. Add the key to `COLLECTION_KEYS` and `ROUTE_FOR_COLLECTION` in `src/lib/content.ts`.
2. Add a registry entry in `src/lib/collections.tsx` (label, intro, icon, layout).
3. Add the directory to `COLLECTIONS` in `scripts/postbuild.mjs`.
4. Create `src/content/<key>/`.

Routes, nav, indexes and feeds follow automatically.

---

## Deployment

Pushing to `main` triggers `.github/workflows/deploy.yml`: install → typecheck →
build → deploy to GitHub Pages.

**One-time setup:** repository → Settings → Pages → Source → **GitHub Actions**.

Because this is a `<user>.github.io` repository, `base` is `/` in `vite.config.ts`.
For a project repository, change it to `/<repo-name>/`.

`scripts/postbuild.mjs` generates `sitemap.xml`, `rss.xml`, `robots.txt`,
`search-index.json`, `.nojekyll` and a `404.html` SPA fallback that restores deep
links on GitHub Pages.

### Custom domain

Add `public/CNAME` containing the domain, then update `site.url` in
`src/site.config.ts` and `SITE_URL` in `scripts/postbuild.mjs`.

---

## Known gaps — deliberate, and worth closing

**Root `README.md` and `.gitignore`.** Both blocked by a file permission during
scaffolding. Copy this file to the root, and create `.gitignore` with at least:
`node_modules`, `dist`, `.DS_Store`, `*.local`, `.env*`.

**Open Graph images.** `public/og/default.svg` is the source. Most social platforms
do not render SVG previews, so export a 1200×630 PNG to `public/og/default.png` and
switch `defaultOgImage` in `src/site.config.ts` and the `og:image` tag in
`index.html`. Any vector tool, or:

```bash
npx --yes sharp-cli --input public/og/default.svg --output public/og/default.png resize 1200 630
```

**Static prerendering.** This is a client-rendered SPA. Google and Bing execute
JavaScript and index it; `sitemap.xml` and `rss.xml` are static, so every entry is
discoverable regardless. If crawler coverage matters more later, `vite-react-ssg`
drops in without changing the content model.

**Syntax highlighting.** Code blocks are styled but not tokenised, which keeps the
build simple and the bundle small. Add `rehype-pretty-code` to `vite.config.ts` if
you start publishing substantial code.

**Résumé PDF.** `src/site.config.ts` points at `/resume/…pdf`. Add the file to
`public/resume/`, or the download button 404s. The print stylesheet works meanwhile.

**Analytics.** `site.analytics` is a null-by-default config block. Nothing loads
until you set a provider — no third-party script ships otherwise.

---

## Architecture

```
src/
  site.config.ts          Identity, links, positioning, career arc
  lib/
    content.ts            MDX glob → typed, sorted, queryable index
    collections.tsx       Per-section metadata: label, intro, icon, layout
    nav.ts                Header, library menu, footer
    seo.ts                Head management, JSON-LD builders
  components/
    ui/                   Button, Badge, Card, Tabs, Accordion (shadcn-style)
    layout/               Header, Footer, Layout, ThemeProvider
    content/              MDX component library + charts + Mermaid
  pages/
    CollectionIndex.tsx   One component renders eight sections
    EntryPage.tsx         One component renders every entry
    …                     Home, About, Experience, Thinking, Toolkit, Résumé, Contact
  data/                   Structured page content (résumé, toolkit, products, taxonomy)
  content/                All MDX. One file per published entry.
    _templates/           The editorial standard, as scaffolds
```

Two components — `CollectionIndex` and `EntryPage` — render eight of the eleven
sections. Sections differ only in registry metadata, which is what makes adding a
ninth cheap.

---

## Editorial standard

The thing that makes this credible is not the design. It is that every entry states
its provenance, names what a decision cost, publishes limitations before results, and
includes a section on when *not* to use AI.

Keep the status badges honest. A concept study and a shipped system must never look
identical to a reader.
