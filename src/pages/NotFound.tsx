import { Link } from 'react-router-dom'
import { Button } from '@/components/ui/button'
import { useSeo } from '@/lib/seo'
import { collectionList } from '@/lib/collections'
import { isHiddenHref } from '@/lib/preview'

export function NotFound() {
  useSeo({ title: 'Not found', noindex: true })

  // A 404 page that lists hidden sections would give the game away.
  const sections = collectionList.filter((c) => !isHiddenHref(`/${c.route}`))

  return (
    <div className="container flex min-h-[64vh] flex-col justify-center py-24">
      <p className="kicker mb-4">404</p>
      <h1 className="max-w-2xl text-display-lg text-balance">This page does not exist — or has not been written yet.</h1>
      <p className="mt-5 max-w-measure text-lg text-muted-foreground">
        The site grows by adding files, so links occasionally arrive before the writing does. Here is where everything
        lives.
      </p>

      <div className="mt-10 flex gap-3">
        <Button asChild>
          <Link to="/">Home</Link>
        </Button>
        <Button asChild variant="outline">
          <Link to="/case-studies">Case studies</Link>
        </Button>
      </div>

      <ul className="mt-14 grid gap-x-10 gap-y-3 border-t border-border pt-8 sm:grid-cols-2 lg:grid-cols-3">
        {sections.map((c) => (
          <li key={c.route}>
            <Link to={`/${c.route}`} className="text-sm text-muted-foreground transition-colors hover:text-foreground">
              {c.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  )
}
