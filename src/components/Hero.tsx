import { Link } from 'react-router'
import { HeroSlides } from '@/components/HeroSlides'

type HeroProps = {
  title: string
  lead: string
  eyebrow?: string
  cta?: {
    label: string
    to: string
  }
  image?: string
  // Photos that take turns, used instead of a single image
  slides?: { src: string; position?: string }[]
  // "large" is for the home page. Inner pages use the shorter "compact" banner.
  size?: 'large' | 'compact'
}

export function Hero({ title, lead, eyebrow, cta, image, slides, size = 'compact' }: HeroProps) {
  return (
    <section className={size === 'large' ? 'hero hero--large' : 'hero'}>
      {slides ? (
        <HeroSlides slides={slides} />
      ) : (
        image && <img className="hero__image" src={image} alt="" fetchPriority="high" />
      )}
      <div className="container hero__content">
        {eyebrow && <p className="eyebrow eyebrow--on-dark">{eyebrow}</p>}
        <h1 className="hero__title">{title}</h1>
        <p className="hero__lead">{lead}</p>
        {cta && (
          <Link className="button button--on-dark hero__cta" to={cta.to}>
            {cta.label}
          </Link>
        )}
      </div>
    </section>
  )
}
