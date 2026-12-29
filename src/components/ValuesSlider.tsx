import { useEffect, useRef, useState } from 'react'
import type { CSSProperties, KeyboardEvent, PointerEvent } from 'react'

type ValuesSliderProps = {
  items: { name: string; description: string; image?: string }[]
}

// How long each value stays before the next one slides in
const DURATION = 5000

// A drag shorter than this is not a swipe
const SWIPE = 40

// The firm's values, one at a time. It moves on by itself, and waits while a finger or the
// mouse button is held on it, or the keyboard is on the names.
export function ValuesSlider({ items }: ValuesSliderProps) {
  const [active, setActive] = useState(0)
  const [paused, setPaused] = useState(false)
  // Visitors who turned animations off choose when to move on.
  const [automatic] = useState(
    () => !window.matchMedia?.('(prefers-reduced-motion: reduce)').matches,
  )
  const dragStart = useRef<number | null>(null)
  const names = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!automatic || paused) {
      return
    }
    const timer = window.setTimeout(() => {
      setActive((current) => (current + 1) % items.length)
    }, DURATION)
    return () => {
      window.clearTimeout(timer)
    }
  }, [active, paused, automatic, items.length])

  function show(index: number) {
    setActive((index + items.length) % items.length)
  }

  function endDrag(event: PointerEvent) {
    setPaused(false)
    if (dragStart.current === null) {
      return
    }
    const distance = event.clientX - dragStart.current
    dragStart.current = null
    if (Math.abs(distance) > SWIPE) {
      show(active + (distance < 0 ? 1 : -1))
    }
  }

  function onKeyDown(event: KeyboardEvent) {
    const step = { ArrowRight: 1, ArrowLeft: -1 }[event.key]
    if (step) {
      event.preventDefault()
      const next = (active + step + items.length) % items.length
      show(next)
      names.current?.querySelectorAll('button')[next]?.focus()
    }
  }

  return (
    <div className="values-slider">
      {/* One picture per value, stacked behind the whole section. Only the current one shows. */}
      <div className="values-slider__backdrops" aria-hidden="true">
        {items.map((item, index) => (
          <div
            key={item.name}
            className="values-slider__backdrop"
            data-active={index === active}
            // Until there is a photo, each value gets its own color
            style={{ '--hue': (200 + index * 45) % 360 } as CSSProperties}
          >
            {item.image ? (
              <img src={item.image} alt="" />
            ) : (
              <span className="values-slider__placeholder">Imagen: {item.name}</span>
            )}
          </div>
        ))}
      </div>

      <div
        className="values-slider__view"
        onPointerDown={(event) => {
          dragStart.current = event.clientX
          setPaused(true)
          event.currentTarget.setPointerCapture?.(event.pointerId)
        }}
        onPointerUp={endDrag}
        onPointerCancel={() => {
          dragStart.current = null
          setPaused(false)
        }}
      >
        <ul className="values-slider__track" style={{ transform: `translateX(-${active * 100}%)` }}>
          {items.map((item, index) => (
            <li key={item.name} className="values-slider__slide" data-active={index === active}>
              <h3 className="values-slider__name">{item.name}</h3>
              <p className="values-slider__description">{item.description}</p>
            </li>
          ))}
        </ul>
      </div>

      <div className="values-slider__controls">
        <button
          type="button"
          className="values-slider__arrow"
          aria-label="Valor anterior"
          onClick={() => {
            show(active - 1)
          }}
        >
          <span aria-hidden="true">←</span>
        </button>
        <span className="values-slider__count">
          {active + 1} / {items.length}
        </span>
        <button
          type="button"
          className="values-slider__arrow"
          aria-label="Valor siguiente"
          onClick={() => {
            show(active + 1)
          }}
        >
          <span aria-hidden="true">→</span>
        </button>
      </div>

      {/* The names are buttons; the arrow keys are an extra way to move between them */}
      {/* eslint-disable-next-line jsx-a11y-x/no-static-element-interactions */}
      <div
        ref={names}
        className="values-slider__names"
        onKeyDown={onKeyDown}
        onFocus={(event) => {
          if (event.target.matches(':focus-visible')) {
            setPaused(true)
          }
        }}
        onBlur={(event) => {
          if (!event.currentTarget.contains(event.relatedTarget)) {
            setPaused(false)
          }
        }}
      >
        {items.map((item, index) => (
          <button
            key={item.name}
            type="button"
            className="values-slider__button"
            aria-current={index === active}
            onClick={() => {
              show(index)
            }}
          >
            {item.name}
            {index === active && automatic && !paused && (
              <span className="values-slider__progress" aria-hidden="true" />
            )}
          </button>
        ))}
      </div>
    </div>
  )
}
