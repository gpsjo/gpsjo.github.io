import { defineConfig, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'
import mdx from '@mdx-js/rollup'
import remarkGfm from 'remark-gfm'
import remarkFrontmatter from 'remark-frontmatter'
import remarkMdxFrontmatter from 'remark-mdx-frontmatter'
import rehypeSlug from 'rehype-slug'
import rehypeAutolinkHeadings from 'rehype-autolink-headings'
import path from 'node:path'

/**
 * MDX, with one important modification.
 *
 * `src/lib/content.ts` reads each entry twice: once compiled (for the component
 * and its frontmatter) and once as raw text via `import.meta.glob(..., { query: '?raw' })`
 * to count words for reading time.
 *
 * Because this plugin runs with `enforce: 'pre'`, it would otherwise also
 * intercept the `foo.mdx?raw` request and compile it — so the raw import
 * silently resolves to `undefined` and every entry reports zero words.
 * Bailing out on any id with a query string hands those requests back to
 * Vite's built-in raw loader, which is what we want.
 */
function mdxPlugin(): Plugin {
  const base = mdx({
    providerImportSource: '@mdx-js/react',
    remarkPlugins: [remarkGfm, remarkFrontmatter, [remarkMdxFrontmatter, { name: 'frontmatter' }]],
    rehypePlugins: [
      rehypeSlug,
      [rehypeAutolinkHeadings, { behavior: 'wrap', properties: { className: ['heading-anchor'] } }],
    ],
  }) as Plugin

  const baseTransform = base.transform as (this: unknown, code: string, id: string) => unknown

  return {
    ...base,
    name: 'mdx-skip-query-ids',
    enforce: 'pre',
    transform(code: string, id: string) {
      if (id.includes('?')) return null
      return baseTransform.call(this, code, id) as never
    },
  }
}

export default defineConfig({
  // Root-level user site (gpsjo.github.io) → base is '/'.
  // If you ever move this to a project repo, set base to '/<repo-name>/'.
  base: '/',
  plugins: [mdxPlugin(), react({ include: /\.(jsx|js|mdx|md|tsx|ts)$/ })],
  resolve: {
    alias: {
      '@': path.resolve(process.cwd(), './src'),
    },
  },
  build: {
    target: 'es2020',
    cssCodeSplit: true,
    sourcemap: false,
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes('node_modules')) {
            if (id.includes('mermaid') || id.includes('dagre') || id.includes('cytoscape')) return 'mermaid'
            if (id.includes('recharts') || id.includes('d3-')) return 'charts'
            if (id.includes('framer-motion')) return 'motion'
            if (id.includes('react-router') || id.includes('react-dom') || id.includes('/react/')) return 'react'
          }
          return undefined
        },
      },
    },
  },
})
