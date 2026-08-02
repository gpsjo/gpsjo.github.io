import { Link } from 'react-router-dom'
import { Github, Linkedin, Mail, Rss } from 'lucide-react'
import { footerNav } from '@/lib/nav'
import { site } from '@/site.config'
import { collectionStats } from '@/lib/content'

export function Footer() {
  const stats = collectionStats()
  const year = new Date().getFullYear()

  return (
    <footer className="mt-32 border-t border-border">
      <div className="container py-16">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_2.6fr]">
          <div className="max-w-sm">
            <p className="text-[0.9375rem] font-semibold tracking-tight">{site.name}</p>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground text-pretty">{site.positioning}</p>

            <div className="mt-6 flex items-center gap-1">
              <a
                href={site.socials.github}
                target="_blank"
                rel="me noreferrer"
                className="rounded-md p-2 text-muted-foreground transition-colors hover:bg-accent hover:text-foreground"
                aria-label="GitHub"
              >
                <Github className="size-4" aria-hidden />
              </a>
              <a
                href={site.socials.linkedin}
                target="_blank"
                rel="me noreferrer"
                className="rounded-md p-2 text-muted-foreground transition-colors hover:bg-accent hover:text-foreground"
                aria-label="LinkedIn"
              >
                <Linkedin className="size-4" aria-hidden />
              </a>
              <a
                href={`mailto:${site.email}`}
                className="rounded-md p-2 text-muted-foreground transition-colors hover:bg-accent hover:text-foreground"
                aria-label="Email"
              >
                <Mail className="size-4" aria-hidden />
              </a>
              <a
                href="/rss.xml"
                className="rounded-md p-2 text-muted-foreground transition-colors hover:bg-accent hover:text-foreground"
                aria-label="RSS feed"
              >
                <Rss className="size-4" aria-hidden />
              </a>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-4">
            {footerNav.map((group) => (
              <div key={group.heading}>
                <p className="kicker mb-4">{group.heading}</p>
                <ul className="space-y-2.5">
                  {group.items.map((item) => (
                    <li key={item.href}>
                      {item.href.startsWith('/') && !item.href.includes('.') ? (
                        <Link
                          to={item.href}
                          className="text-[0.8125rem] text-muted-foreground transition-colors hover:text-foreground"
                        >
                          {item.label}
                        </Link>
                      ) : (
                        <a
                          href={item.href}
                          className="text-[0.8125rem] text-muted-foreground transition-colors hover:text-foreground"
                        >
                          {item.label}
                        </a>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-16 flex flex-col gap-3 border-t border-border pt-8 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {site.name}. Built with React, Vite and MDX. Deployed from source on every push.
          </p>
          <p className="tabular-nums">
            {stats.entries} published {stats.entries === 1 ? 'entry' : 'entries'} · {stats.words.toLocaleString('en-GB')}{' '}
            words
          </p>
        </div>
      </div>
    </footer>
  )
}
