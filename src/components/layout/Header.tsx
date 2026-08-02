import { useEffect, useState } from 'react'
import { Link, NavLink as RouterNavLink, useLocation } from 'react-router-dom'
import * as DropdownMenu from '@radix-ui/react-dropdown-menu'
import { ChevronDown, Menu, X } from 'lucide-react'
import { cn } from '@/lib/utils'
import { libraryNav, libraryNavVisible, primaryNav } from '@/lib/nav'
import { site } from '@/site.config'
import { ThemeToggle } from './ThemeToggle'
import { Button } from '@/components/ui/button'

export function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const location = useLocation()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    setMobileOpen(false)
  }, [location.pathname])

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [mobileOpen])

  const libraryActive = libraryNav.items.some((i) => location.pathname.startsWith(i.href))

  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-md focus:bg-primary focus:px-4 focus:py-2 focus:text-sm focus:text-primary-foreground"
      >
        Skip to content
      </a>

      <header
        className={cn(
          'sticky top-0 z-50 w-full border-b transition-colors duration-200',
          scrolled ? 'border-border bg-background/80 backdrop-blur-xl' : 'border-transparent bg-background',
        )}
      >
        <div className="container flex h-16 items-center justify-between gap-6">
          <Link to="/" className="group flex items-baseline gap-2.5 shrink-0" aria-label={`${site.name} — home`}>
            <span className="text-[0.9375rem] font-semibold tracking-tight">{site.name}</span>
            <span className="hidden text-[0.8125rem] text-muted-foreground sm:inline">{site.role}</span>
          </Link>

          <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary">
            {primaryNav.map((item) => (
              <RouterNavLink
                key={item.href}
                to={item.href}
                className={({ isActive }) =>
                  cn(
                    'rounded-md px-3 py-2 text-[0.8125rem] font-medium transition-colors',
                    isActive ? 'text-foreground' : 'text-muted-foreground hover:text-foreground',
                  )
                }
              >
                {item.label}
              </RouterNavLink>
            ))}

            {libraryNavVisible && (
            <DropdownMenu.Root>
              <DropdownMenu.Trigger
                className={cn(
                  'inline-flex items-center gap-1 rounded-md px-3 py-2 text-[0.8125rem] font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring data-[state=open]:text-foreground',
                  libraryActive ? 'text-foreground' : 'text-muted-foreground hover:text-foreground',
                )}
              >
                {libraryNav.label}
                <ChevronDown className="size-3.5 transition-transform duration-200 data-[state=open]:rotate-180" />
              </DropdownMenu.Trigger>
              <DropdownMenu.Portal>
                <DropdownMenu.Content
                  align="end"
                  sideOffset={8}
                  className="z-50 w-[360px] rounded-lg border border-border bg-card p-2 shadow-xl shadow-black/5 dark:shadow-black/40"
                >
                  {libraryNav.items.map((item) => (
                    <DropdownMenu.Item key={item.href} asChild>
                      <Link
                        to={item.href}
                        className="flex cursor-pointer flex-col gap-0.5 rounded-md px-3 py-2.5 outline-none transition-colors focus:bg-accent data-[highlighted]:bg-accent"
                      >
                        <span className="text-[0.8125rem] font-medium">{item.label}</span>
                        {item.blurb && <span className="text-xs text-muted-foreground">{item.blurb}</span>}
                      </Link>
                    </DropdownMenu.Item>
                  ))}
                </DropdownMenu.Content>
              </DropdownMenu.Portal>
            </DropdownMenu.Root>
            )}
          </nav>

          <div className="flex items-center gap-1.5">
            <ThemeToggle />
            <Button asChild size="sm" className="hidden sm:inline-flex">
              <Link to="/resume">Résumé</Link>
            </Button>
            <Button
              variant="ghost"
              size="icon"
              className="lg:hidden"
              onClick={() => setMobileOpen((v) => !v)}
              aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? <X aria-hidden /> : <Menu aria-hidden />}
            </Button>
          </div>
        </div>
      </header>

      {mobileOpen && (
        <div className="fixed inset-x-0 bottom-0 top-16 z-40 overflow-y-auto border-t border-border bg-background lg:hidden">
          <nav className="container py-8" aria-label="Mobile">
            <ul className="space-y-1">
              {primaryNav.map((item) => (
                <li key={item.href}>
                  <Link to={item.href} className="block py-2.5 text-lg font-medium tracking-tight">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>

            {libraryNavVisible && (
              <>
                <p className="kicker mt-9 mb-3">{libraryNav.label}</p>
                <ul className="space-y-1">
                  {libraryNav.items.map((item) => (
                    <li key={item.href}>
                      <Link to={item.href} className="block py-2">
                        <span className="text-[0.9375rem] font-medium">{item.label}</span>
                        {item.blurb && <span className="block text-xs text-muted-foreground">{item.blurb}</span>}
                      </Link>
                    </li>
                  ))}
                </ul>
              </>
            )}

            <div className="mt-9 flex gap-2">
              <Button asChild className="flex-1">
                <Link to="/resume">Résumé</Link>
              </Button>
              <Button asChild variant="outline" className="flex-1">
                <Link to="/contact">Contact</Link>
              </Button>
            </div>
          </nav>
        </div>
      )}
    </>
  )
}
