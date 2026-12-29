import { useEffect, useState } from 'react'

type HeroSlidesProps = {
  slides: { src: string; position?: string }[]
}

// How long each photo stays before the next one fades in
const DURATION = 6000

// Photos that take turns behind the headline. Each dissolves into the next while slowly
// zooming in. Visitors who turned animations off choose when to change them.
export function HeroSlides({ slides }: HeroSlidesProps) {
  const [active, setActive] = useState(0)

  useEffect(() => {
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) {
      return
    }
    const timer = window.setTimeout(() => {
      setActive((current) => (current + 1) % slides.length)
    }, DURATION)
    return () => {
      window.clearTimeout(timer)
    }
  }, [active, slides.length])

  return (
    <>
      {slides.map((slide, index) => (
        <img
          // The list never changes order, and a photo may appear twice
          key={index}
          className="hero__image hero__image--slide"
          src={slide.src}
          style={{ objectPosition: slide.position }}
          data-active={index === active}
          alt=""
          fetchPriority={index === 0 ? 'high' : 'low'}
        />
      ))}
      <div className="hero__dots">
        {slides.map((_, index) => (
          <button
            key={index}
            type="button"
            className="hero__dot"
            aria-label={`Foto ${String(index + 1)}`}
            aria-current={index === active}
            onClick={() => {
              setActive(index)
            }}
          />
        ))}
      </div>
    </>
  )
}
