import { motion } from 'framer-motion'
import type { ReactNode } from 'react'
import { cn } from '@/lib/utils'

interface PageHeaderProps {
  kicker?: string
  title: string
  intro?: string
  /** Smaller print below the intro — used for honest framing of a section. */
  disclosure?: string
  children?: ReactNode
  className?: string
  align?: 'left' | 'center'
}

export function PageHeader({ kicker, title, intro, disclosure, children, className, align = 'left' }: PageHeaderProps) {
  return (
    <header className={cn('container pt-16 pb-10 md:pt-24 md:pb-14', className)}>
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        className={cn('max-w-3xl', align === 'center' && 'mx-auto text-center')}
      >
        {kicker && <p className="kicker mb-4">{kicker}</p>}
        <h1 className="text-display-lg text-balance">{title}</h1>
        {intro && <p className="mt-5 max-w-measure text-lg leading-relaxed text-muted-foreground text-pretty">{intro}</p>}
        {disclosure && (
          <p className="mt-5 max-w-measure border-l-2 border-border pl-4 text-[0.8125rem] leading-relaxed text-muted-foreground">
            {disclosure}
          </p>
        )}
        {children && <div className="mt-8">{children}</div>}
      </motion.div>
    </header>
  )
}

export function SectionHeading({
  kicker,
  title,
  intro,
  action,
  className,
}: {
  kicker?: string
  title: string
  intro?: string
  action?: ReactNode
  className?: string
}) {
  return (
    <div className={cn('mb-10 flex flex-wrap items-end justify-between gap-6', className)}>
      <div className="max-w-2xl">
        {kicker && <p className="kicker mb-3">{kicker}</p>}
        <h2 className="text-display-md text-balance">{title}</h2>
        {intro && <p className="mt-3 text-[0.9375rem] leading-relaxed text-muted-foreground text-pretty">{intro}</p>}
      </div>
      {action}
    </div>
  )
}
