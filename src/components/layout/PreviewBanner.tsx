import { EyeOff } from 'lucide-react'
import { previewBannerVisible } from '@/lib/preview'
import { HIDDEN_ROUTES } from '@/site.flags'

/**
 * Shown only when the ?preview=<key> unlock is active in this browser.
 * Nobody else ever sees this, and it is the reminder that what you are looking
 * at is not what a visitor sees.
 */
export function PreviewBanner() {
  if (!previewBannerVisible) return null

  return (
    <div className="border-b border-amber-500/30 bg-amber-500/10 print:hidden">
      <div className="container flex flex-wrap items-center gap-x-3 gap-y-1 py-2 text-xs text-amber-900 dark:text-amber-300">
        <EyeOff className="size-3.5 shrink-0" aria-hidden />
        <span className="font-medium">Preview mode</span>
        <span className="text-amber-900/70 dark:text-amber-300/70">
          {HIDDEN_ROUTES.length} section{HIDDEN_ROUTES.length === 1 ? '' : 's'} hidden from visitors are visible to you.
        </span>
        <a href="/?preview=off" className="ml-auto underline underline-offset-2 hover:no-underline">
          Turn off
        </a>
      </div>
    </div>
  )
}
