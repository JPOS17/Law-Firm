import { site } from '@/content/site'

const newTab = { target: '_blank', rel: 'noopener noreferrer' }

// The fastest ways to reach the firm, as large cards at the top of the contact page
export function QuickContacts() {
  const [user, domain] = site.email.split('@')

  return (
    <ul className="quick-contacts" aria-label="Formas rápidas de contacto">
      <li>
        <a className="quick-contacts__card" href={site.whatsapp.href} {...newTab}>
          <span className="quick-contacts__way">WhatsApp</span>
          <span className="quick-contacts__value">{site.whatsapp.label}</span>
          <span className="quick-contacts__hint">Escríbanos un mensaje →</span>
          <span className="visually-hidden"> (se abre en una pestaña nueva)</span>
        </a>
      </li>
      <li>
        <a className="quick-contacts__card" href={site.phone.href}>
          <span className="quick-contacts__way">Teléfono</span>
          <span className="quick-contacts__value">{site.phone.label}</span>
          <span className="quick-contacts__hint">Lunes a jueves, en horario de oficina →</span>
        </a>
      </li>
      <li>
        <a className="quick-contacts__card" href={`mailto:${site.email}`}>
          <span className="quick-contacts__way">Correo electrónico</span>
          <span className="quick-contacts__value">
            {/* A long address may break, but only after the @ */}
            {user}@<wbr />
            {domain}
          </span>
          <span className="quick-contacts__hint">Envíenos un correo →</span>
        </a>
      </li>
    </ul>
  )
}
