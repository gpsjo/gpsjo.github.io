import type { AnchorHTMLAttributes, ImgHTMLAttributes, ReactNode, TableHTMLAttributes } from 'react'
import { Link } from 'react-router-dom'
import { Mermaid } from './Mermaid'
import { BarChart, LineChart, RadarChart, ScoreBars } from './Charts'
import {
  BeforeAfter,
  Callout,
  Decision,
  Framework,
  Marker,
  Metrics,
  Pull,
  TradeOffs,
  WhenNotToUseAI,
} from './Blocks'
import { Placeholder, Wireframe } from './Placeholder'

/** Internal links route through react-router; external ones open safely. */
function A({ href = '', children, ...rest }: AnchorHTMLAttributes<HTMLAnchorElement>) {
  const isInternal = href.startsWith('/') && !href.includes('.xml') && !href.includes('.pdf')
  if (isInternal) {
    return (
      <Link to={href} {...rest}>
        {children}
      </Link>
    )
  }
  const isAnchor = href.startsWith('#')
  return (
    <a href={href} target={isAnchor ? undefined : '_blank'} rel={isAnchor ? undefined : 'noreferrer'} {...rest}>
      {children}
    </a>
  )
}

/** Tables in a report need to scroll on mobile without breaking the measure. */
function Table(props: TableHTMLAttributes<HTMLTableElement>) {
  return (
    <div className="my-8 -mx-6 overflow-x-auto px-6 sm:mx-0 sm:px-0">
      <table {...props} />
    </div>
  )
}

function Img({ alt = '', ...rest }: ImgHTMLAttributes<HTMLImageElement>) {
  return <img alt={alt} loading="lazy" decoding="async" className="rounded-lg border border-border" {...rest} />
}

function Figure({ src, alt, caption }: { src: string; alt: string; caption?: string }) {
  return (
    <figure className="not-prose my-10">
      <img src={src} alt={alt} loading="lazy" decoding="async" className="w-full rounded-lg border border-border" />
      {caption && <figcaption className="mt-3 text-xs text-muted-foreground">{caption}</figcaption>}
    </figure>
  )
}

/** Two-column layout inside an article, collapsing on mobile. */
function Split({ children }: { children: ReactNode }) {
  return <div className="not-prose my-10 grid gap-6 md:grid-cols-2">{children}</div>
}

export const mdxComponents = {
  a: A,
  table: Table,
  img: Img,

  // Editorial
  Callout,
  Pull,
  Marker,
  Split,
  Figure,

  // Product thinking
  Decision,
  TradeOffs,
  Framework,
  Metrics,
  BeforeAfter,
  WhenNotToUseAI,

  // Visuals
  Mermaid,
  BarChart,
  LineChart,
  RadarChart,
  ScoreBars,
  Placeholder,
  Wireframe,
}

export type MdxComponentMap = typeof mdxComponents
