import * as React from 'react'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '@/lib/utils'
import type { EntryStatus } from '@/lib/content'

const badgeVariants = cva(
  'inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[0.6875rem] font-medium tracking-wide transition-colors',
  {
    variants: {
      variant: {
        default: 'border-border bg-muted text-muted-foreground',
        outline: 'border-border text-muted-foreground',
        solid: 'border-transparent bg-primary text-primary-foreground',
        signal: 'border-transparent bg-signal/12 text-signal',
      },
    },
    defaultVariants: { variant: 'default' },
  },
)

export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement>, VariantProps<typeof badgeVariants> {}

export function Badge({ className, variant, ...props }: BadgeProps) {
  return <span className={cn(badgeVariants({ variant }), className)} {...props} />
}

/**
 * Provenance badge. This exists so nothing on the site reads as more real than it is —
 * a concept study and a shipped system should never look identical to a recruiter.
 */
export function StatusBadge({ status, className }: { status?: EntryStatus; className?: string }) {
  if (!status) return null

  const styles: Record<EntryStatus, string> = {
    Shipped: 'border-transparent bg-emerald-500/12 text-emerald-700 dark:text-emerald-400',
    Live: 'border-transparent bg-emerald-500/12 text-emerald-700 dark:text-emerald-400',
    'In progress': 'border-transparent bg-amber-500/14 text-amber-700 dark:text-amber-400',
    Ongoing: 'border-transparent bg-amber-500/14 text-amber-700 dark:text-amber-400',
    Concept: 'border-border bg-muted text-muted-foreground',
    Speculative: 'border-dashed border-muted-foreground/40 bg-transparent text-muted-foreground',
    Planned: 'border-dashed border-muted-foreground/40 bg-transparent text-muted-foreground',
    Archived: 'border-border bg-transparent text-muted-foreground/80',
  }

  const dot: Record<EntryStatus, string> = {
    Shipped: 'bg-emerald-500',
    Live: 'bg-emerald-500',
    'In progress': 'bg-amber-500',
    Ongoing: 'bg-amber-500',
    Concept: 'bg-muted-foreground/50',
    Speculative: 'bg-muted-foreground/30',
    Planned: 'bg-muted-foreground/30',
    Archived: 'bg-muted-foreground/30',
  }

  return (
    <Badge className={cn(styles[status], className)}>
      <span className={cn('size-1.5 rounded-full', dot[status])} aria-hidden />
      {status}
    </Badge>
  )
}
