import { OfficeHours } from '@/components/OfficeHours'
import { site } from '@/content/site'

// Practical details right under the hero, so a visitor never has to hunt for them
export function OfficeStrip() {
  return (
    <section className="office-strip" aria-label="Datos del despacho">
      <dl className="container office-strip__list">
        <div>
          <dt>Oficina</dt>
          <dd>
            <a
              className="office-strip__map-link"
              href={site.map.linkUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              {site.address.street}, {site.address.area}
              <span className="visually-hidden"> (abre Google Maps en una pestaña nueva)</span>
            </a>
          </dd>
        </div>
        <div>
          <dt>Horario</dt>
          <dd>
            <OfficeHours />
          </dd>
        </div>
        <div>
          <dt>Teléfono</dt>
          <dd>
            <a href={site.phone.href}>{site.phone.label}</a>
          </dd>
        </div>
      </dl>
    </section>
  )
}
