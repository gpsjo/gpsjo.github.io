import { createContext, useContext, useEffect, useState, type ReactNode } from 'react'
import { useReducedMotion } from 'framer-motion'

/**
 * A looping "selection sweep" highlight.
 *
 * <SweepSequence count={3}> drives a single active index on a timer;
 * each <Sweep index={n}> lights up when its turn comes round. Only one phrase
 * is ever highlighted, which keeps the eye moving through the sentence instead
 * of fighting three emphases at once.
 *
 * Styling lives in .sweep (src/index.css) so the transition curves sit next to
 * the ::selection colours they are imitating.
 */

const SweepContext = createContext(-1)

/* Timing, in ms. Tuned so a phrase is readable while lit rather than flashing. */
const SWEEP_IN = 520
const HOLD = 1700
const SWEEP_OUT = 300
const GAP = 220 // between phrases
const REST = 1400 // longer beat before the loop restarts
const LEAD_IN = 750 // let the hero finish animating in first

export function SweepSequence({ count, children }: { count: number; children: ReactNode }) {
  const reduceMotion = useReducedMotion()
  const [active, setActive] = useState(-1)

  useEffect(() => {
    if (reduceMotion || count < 1) return

    let cancelled = false
    const timers: number[] = []

    const after = (ms: number, fn: () => void) => {
      timers.push(window.setTimeout(() => !cancelled && fn(), ms))
    }

    const light = (i: number) => {
      setActive(i)
      after(SWEEP_IN + HOLD, () => {
        setActive(-1)
        const last = i === count - 1
        after(SWEEP_OUT + (last ? REST : GAP), () => light(last ? 0 : i + 1))
      })
    }

    after(LEAD_IN, () => light(0))

    return () => {
      cancelled = true
      timers.forEach(clearTimeout)
    }
  }, [count, reduceMotion])

  return <SweepContext.Provider value={active}>{children}</SweepContext.Provider>
}

export function Sweep({ index, children }: { index: number; children: ReactNode }) {
  const active = useContext(SweepContext)
  return (
    <span className="sweep" data-on={active === index}>
      {children}
    </span>
  )
}
