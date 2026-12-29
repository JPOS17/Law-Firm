import { useEffect, useRef, useState } from 'react'
import { Link, useLocation } from 'react-router'
import { FramedImage } from '@/components/FramedImage'
import type { Service } from '@/content/services'

type ServiceExplorerProps = {
  services: Service[]
}

function slugFromHash(hash: string, services: Service[]) {
  const target = decodeURIComponent(hash.slice(1))
  return services.find((service) => service.slug === target)?.slug
}

// The areas of practice as photo cards. Choosing one slides its details over the cards.
export function ServiceExplorer({ services }: ServiceExplorerProps) {
  const { hash } = useLocation()
  const fromHash = slugFromHash(hash, services)

  // The selected area is remembered after closing, so it stays in view while sliding out.
  const [selected, setSelected] = useState(fromHash)
  const [open, setOpen] = useState(fromHash !== undefined)
  const [lastHash, setLastHash] = useState(hash)
  // The text only animates in after a click on a card. Someone arriving from a link has
  // already chosen, so the details are simply there.
  const [animate, setAnimate] = useState(false)
  const stage = useRef<HTMLDivElement>(null)
  const title = useRef<HTMLHeadingElement>(null)
  // Set by a click, so that focus only moves when the visitor did something.
  const moveFocus = useRef(false)

  // When the address changes to point at one of the areas, open it.
  if (hash !== lastHash) {
    setLastHash(hash)
    if (fromHash) {
      setSelected(fromHash)
      setOpen(true)
    }
  }

  // Arriving from a link to one area: show the top of the section, where the details are.
  useEffect(() => {
    if (fromHash) {
      stage.current?.scrollIntoView?.({ block: 'start' })
    }
  }, [fromHash])

  // Keyboard and screen reader users follow along: to the title on opening, and back to
  // the card on closing. The scroll keeps the top of the details on screen.
  useEffect(() => {
    if (!moveFocus.current) {
      return
    }
    moveFocus.current = false
    if (open) {
      title.current?.focus({ preventScroll: true })
      stage.current?.scrollIntoView?.({ block: 'start', behavior: 'smooth' })
    } else {
      document.getElementById(`${selected ?? ''}-card`)?.focus({ preventScroll: true })
    }
  }, [open, selected])

  function close() {
    moveFocus.current = true
    setOpen(false)
  }

  useEffect(() => {
    if (!open) {
      return
    }
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        close()
      }
    }
    document.addEventListener('keydown', onKeyDown)
    return () => {
      document.removeEventListener('keydown', onKeyDown)
    }
  }, [open])

  const service = services.find((item) => item.slug === selected)

  return (
    <div ref={stage} className="explorer" data-open={open} data-animate={animate}>
      <ul className="explorer__cards" data-count={services.length} inert={open}>
        {services.map((item, index) => (
          <li key={item.slug}>
            <h3 id={item.slug} className="explorer__heading">
              <button
                type="button"
                id={`${item.slug}-card`}
                className="explorer__card"
                data-variant={index % 4}
                onClick={() => {
                  moveFocus.current = true
                  setAnimate(true)
                  setSelected(item.slug)
                  setOpen(true)
                }}
              >
                {item.image && <img className="explorer__photo" src={item.image.src} alt="" />}
                <span className="explorer__label">{item.title}</span>
              </button>
            </h3>
          </li>
        ))}
      </ul>

      <section className="explorer__detail" aria-labelledby="explorer-title" inert={!open}>
        {service && (
          // The key restarts the entrance of the text for each area.
          <div key={service.slug}>
            <button type="button" className="explorer__back" onClick={close}>
              <span aria-hidden="true">← </span>Todas las áreas
            </button>
            <div className="explorer__body">
              <FramedImage photo={service.image} placeholder={`Imagen: ${service.title}`} />
              <div className="explorer__text">
                <h4 id="explorer-title" ref={title} className="explorer__title" tabIndex={-1}>
                  {service.title}
                </h4>
                <p className="explorer__description">{service.description}</p>
                <Link to="/contacto" className="button button--primary">
                  Consultar sobre esta área
                </Link>
              </div>
            </div>
          </div>
        )}
      </section>
    </div>
  )
}
