import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function formatDate(iso: string, opts?: Intl.DateTimeFormatOptions) {
  const d = new Date(iso)
  if (Number.isNaN(d.getTime())) return iso
  return d.toLocaleDateString('en-GB', opts ?? { year: 'numeric', month: 'short', day: 'numeric' })
}

export function formatYearMonth(iso: string) {
  return formatDate(iso, { year: 'numeric', month: 'long' })
}

export function readingTime(words: number) {
  return Math.max(1, Math.round(words / 225))
}

export function groupBy<T, K extends string | number>(items: T[], key: (item: T) => K) {
  return items.reduce<Record<K, T[]>>(
    (acc, item) => {
      const k = key(item)
      ;(acc[k] ||= []).push(item)
      return acc
    },
    {} as Record<K, T[]>,
  )
}

export function unique<T>(items: T[]): T[] {
  return Array.from(new Set(items))
}
