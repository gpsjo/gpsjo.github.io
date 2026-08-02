import { useEffect, useMemo, useState } from 'react'
import { cn } from '@/lib/utils'

interface Heading {
  id: string
  text: string
  level: 2 | 3
}

/**
 * Reads headings out of the rendered article rather than parsing MDX ahead of
 * time — one source of truth, and it stays correct if a component injects a
 * heading of its own.
 */
export function TableOfContents({ containerId = 'article-body' }: { containerId?: string }) {
  const [headings, setHeadings] = useState<Heading[]>([])
  const [activeId, setActiveId] = useState<string>('')

  useEffect(() => {
    const container = document.getElementById(containerId)
    if (!container) return

    const found = Array.from(container.querySelectorAll<HTMLHeadingElement>('h2[id], h3[id]')).map((el) => ({
      id: el.id,
      text: el.textContent?.replace(/#$/, '').trim() ?? '',
      level: (el.tagName === 'H2' ? 2 : 3) as 2 | 3,
    }))

    setHeadings(found)
  }, [containerId])

  const ids = useMemo(() => headings.map((h) => h.id), [headings])

  useEffect(() => {
    if (ids.length === 0) return

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)
        if (visible[0]) setActiveId(visible[0].target.id)
      },
      { rootMargin: '-88px 0px -70% 0px', threshold: 0 },
    )

    for (const id of ids) {
      const el = document.getElementById(id)
      if (el) observer.observe(el)
    }

    return () => observer.disconnect()
  }, [ids])

  if (headings.length < 3) return null

  return (
    <nav aria-label="On this page" className="text-sm">
      <p className="kicker mb-4">On this page</p>
      <ul className="space-y-2.5 border-l border-border">
        {headings.map((h) => (
          <li key={h.id} className={cn(h.level === 3 && 'ml-3')}>
            <a
              href={`#${h.id}`}
              className={cn(
                '-ml-px block border-l-2 py-0.5 pl-4 text-[0.8125rem] leading-snug transition-colors',
                activeId === h.id
                  ? 'border-foreground text-foreground'
                  : 'border-transparent text-muted-foreground hover:text-foreground',
              )}
            >
              {h.text}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  )
}

/** Thin progress bar pinned under the header while reading a long piece. */
export function ReadingProgress() {
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    const onScroll = () => {
      const scrollable = document.documentElement.scrollHeight - window.innerHeight
      setProgress(scrollable > 0 ? Math.min(1, window.scrollY / scrollable) : 0)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [])

  return (
    <div className="fixed inset-x-0 top-16 z-40 h-px bg-transparent" aria-hidden>
      <div
        className="h-px origin-left bg-foreground/40 transition-transform duration-150"
        style={{ transform: `scaleX(${progress})` }}
      />
    </div>
  )
}
