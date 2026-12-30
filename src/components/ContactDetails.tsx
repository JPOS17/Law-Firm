import { OfficeHours } from '@/components/OfficeHours'
import { site } from '@/content/site'

export function ContactDetails() {
  const { address } = site

  return (
    <div className="contact-details">
      <h3 className="contact-details__title">Visítenos</h3>
      <dl className="contact-details__list">
        <div>
          <dt className="contact-details__term">Dirección</dt>
          <dd className="contact-details__value">
            <a href={site.map.linkUrl} target="_blank" rel="noopener noreferrer">
              {address.street}
              <br />
              {address.area}
              <br />
              {address.postalCode} {address.city}
              <span className="visually-hidden"> (abre Google Maps en una pestaña nueva)</span>
            </a>
          </dd>
        </div>
        <div>
          <dt className="contact-details__term">Horario</dt>
          <dd className="contact-details__value">
            <OfficeHours />
          </dd>
        </div>
      </dl>
    </div>
  )
}
