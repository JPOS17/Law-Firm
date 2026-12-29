import { Link } from 'react-router'
import type { Service } from '@/content/services'

type AreaPanelsProps = {
  services: Service[]
}

// The areas of practice on the home page: one band per area, each leading to its details.
export function AreaPanels({ services }: AreaPanelsProps) {
  return (
    <ul className="area-panels">
      {services.map((service, index) => (
        <li key={service.slug}>
          <Link
            className="area-panels__link"
            to={`/servicios#${service.slug}`}
            data-variant={index % 4}
            // Slides between the pages, both ways: see page-transition.css
            viewTransition
          >
            {/* Until an area has a photo, its colored background shows */}
            {service.image && <img className="area-panels__photo" src={service.image.src} alt="" />}
            <span className="area-panels__label">{service.title}</span>
          </Link>
        </li>
      ))}
    </ul>
  )
}
