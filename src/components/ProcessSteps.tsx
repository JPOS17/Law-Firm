import { useEffect, useRef, useState } from 'react'
import type { CSSProperties } from 'react'

type Step = {
  title: string
  description: string
}

type ProcessStepsProps = {
  steps: Step[]
}

// The stages of a case on a line that draws itself the first time it is scrolled into view
export function ProcessSteps({ steps }: ProcessStepsProps) {
  const list = useRef<HTMLOListElement>(null)
  // "done" shows everything. It stays that way if the browser can't tell us when the list
  // is on screen, or if the visitor turned animations off. Decided before the first paint,
  // so the steps never flash and then disappear.
  const [state, setState] = useState<'done' | 'waiting' | 'playing'>(() =>
    'IntersectionObserver' in window &&
    !window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
      ? 'waiting'
      : 'done',
  )

  useEffect(() => {
    if (state !== 'waiting' || !list.current) {
      return
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setState('playing')
        }
      },
      { threshold: 0.3 },
    )
    observer.observe(list.current)
    return () => {
      observer.disconnect()
    }
  }, [state])

  return (
    <ol
      ref={list}
      className="process"
      data-state={state}
      style={{ '--count': steps.length } as CSSProperties}
    >
      {steps.map((step, index) => (
        <li
          key={step.title}
          className="process__step"
          style={{ '--index': index } as CSSProperties}
        >
          {/* The line to the next stage. It sits outside the card, so it stays put when the card moves. */}
          {index < steps.length - 1 && <span className="process__line" aria-hidden="true" />}
          <div className="process__card">
            <h3 className="process__title">{step.title}</h3>
            <p className="process__description">{step.description}</p>
          </div>
        </li>
      ))}
    </ol>
  )
}
