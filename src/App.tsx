import { lazy, Suspense } from 'react'
import { Route, Routes } from 'react-router-dom'
import { Layout } from '@/components/layout/Layout'
import { Home } from '@/pages/Home'
import { CollectionIndex } from '@/pages/CollectionIndex'
import { EntryPage } from '@/pages/EntryPage'
import { NotFound } from '@/pages/NotFound'
import { collectionList } from '@/lib/collections'

/* Bespoke pages are code-split — the home page should not pay for the résumé. */
const About = lazy(() => import('@/pages/About').then((m) => ({ default: m.About })))
const Experience = lazy(() => import('@/pages/Experience').then((m) => ({ default: m.Experience })))
const ThinkingIndex = lazy(() => import('@/pages/ThinkingIndex').then((m) => ({ default: m.ThinkingIndex })))
const Toolkit = lazy(() => import('@/pages/Toolkit').then((m) => ({ default: m.Toolkit })))
const LiveProducts = lazy(() => import('@/pages/LiveProducts').then((m) => ({ default: m.LiveProducts })))
const Resume = lazy(() => import('@/pages/Resume').then((m) => ({ default: m.Resume })))
const Contact = lazy(() => import('@/pages/Contact').then((m) => ({ default: m.Contact })))

function RouteFallback() {
  return <div className="container py-32" aria-busy="true" />
}

/** Collections that have their own hand-built index page. */
const CUSTOM_INDEX = new Set(['ai-product-thinking', 'experience'])

export default function App() {
  return (
    <Suspense fallback={<RouteFallback />}>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<Home />} />

          <Route path="about" element={<About />} />
          <Route path="toolkit" element={<Toolkit />} />
          <Route path="live-products" element={<LiveProducts />} />
          <Route path="resume" element={<Resume />} />
          <Route path="contact" element={<Contact />} />

          <Route path="experience" element={<Experience />} />
          <Route path="experience/:slug" element={<EntryPage route="experience" />} />

          <Route path="ai-product-thinking" element={<ThinkingIndex />} />
          <Route path="ai-product-thinking/:slug" element={<EntryPage route="ai-product-thinking" />} />

          {/* Every remaining collection is driven by the registry: adding one
              to src/lib/collections.tsx creates both routes automatically. */}
          {collectionList
            .filter((c) => !CUSTOM_INDEX.has(c.route))
            .map((c) => (
              <Route key={c.route} path={c.route}>
                <Route index element={<CollectionIndex route={c.route} />} />
                <Route path=":slug" element={<EntryPage route={c.route} />} />
              </Route>
            ))}

          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </Suspense>
  )
}
