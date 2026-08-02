import { MDXProvider } from '@mdx-js/react'
import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import AboutContent from '@/content/pages/about.mdx'
import { mdxComponents } from '@/components/content/MdxComponents'
import { TableOfContents } from '@/components/content/TableOfContents'
import { PageHeader } from '@/components/PageHeader'
import { Button } from '@/components/ui/button'
import { useSeo } from '@/lib/seo'
import { isHiddenHref } from '@/lib/preview'
import { site } from '@/site.config'

export function About() {
  const showExperience = !isHiddenHref('/experience')

  useSeo({
    title: 'Product Philosophy',
    description:
      'Not a biography. The principles I use to decide what to build, what to kill, and when a probabilistic system is the wrong answer.',
    path: '/about',
    type: 'profile',
  })

  return (
    <div className="pb-24">
      <PageHeader
        kicker="About"
        title="Product philosophy"
        intro="Not a biography — that is the résumé. This is how I decide: what I have learned from five years of rail distribution, what I am still working out, and which of it I think actually transfers."
      />

      <div className="container">
        <div className="grid gap-14 lg:grid-cols-[minmax(0,1fr)_220px] lg:gap-16">
          <div id="article-body" className="prose dark:prose-invert min-w-0 max-w-prose">
            <MDXProvider components={mdxComponents}>
              <AboutContent components={mdxComponents} />
            </MDXProvider>
          </div>

          <aside className="hidden lg:block">
            <div className="sticky top-28">
              <TableOfContents />
            </div>
          </aside>
        </div>

        <div className="mt-20 rounded-lg border border-border bg-surface p-10">
          <h2 className="max-w-xl text-display-md text-balance">
            {showExperience ? 'These are claims. The decision records are the evidence.' : 'These are claims. The work is the evidence.'}
          </h2>
          <p className="mt-4 max-w-measure text-[0.9375rem] leading-relaxed text-muted-foreground">
            {showExperience
              ? 'Principles are cheap. Judge them against the four roles under Experience — including the parts that did not go my way.'
              : 'Principles are cheap. Judge them against the roles on the résumé and the products I built solo — including the one I killed.'}
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Button asChild>
              <Link to={showExperience ? '/experience' : '/resume'}>
                {showExperience ? 'Decision records' : 'Résumé'}
                <ArrowRight aria-hidden />
              </Link>
            </Button>
            <Button asChild variant="outline">
              <Link to="/live-products">Built from scratch</Link>
            </Button>
            <Button asChild variant="ghost">
              <a href={`mailto:${site.email}`}>Disagree with something</a>
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}
