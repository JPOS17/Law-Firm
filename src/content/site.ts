type NavItem = {
  label: string
  to: string
}

const address = {
  street: 'Sierra Fría 427',
  area: 'Bosques del Prado Norte',
  city: 'Aguascalientes, Ags.',
  postalCode: '20127',
}

// Kept in parts so that the page can break lines between them, never inside one.
const officeHours = {
  days: 'Lunes a Jueves',
  morning: '8:30–14:00 y',
  afternoon: '16:00–19:00 h',
}

const addressLine = `${address.street}, ${address.area}, ${address.postalCode} ${address.city}`

// The team page is switched off for now. To bring it back: change this to true, and in
// public/sitemap.xml remove the comment marks around its address.
export const showTeamPage: boolean = false

export const site = {
  name: 'Delgado Gutiérrez Abogados',
  tagline: 'Asesoría y planeación estratégica legal',
  // TODO(client): confirm the final domain. No trailing slash. If it changes, also update
  // index.html and public/robots.txt and public/sitemap.xml (tests/seo fails until they match).
  url: 'https://delgadoabogados.com.mx',
  // The default summary, used by search engines and when the link is shared.
  description:
    'Despacho de abogados en Aguascalientes: asesoría y planeación estratégica legal. Atendemos asuntos en Aguascalientes, Guanajuato y Jalisco.',
  // States where the firm takes cases (from the client's questionnaire).
  areasServed: ['Aguascalientes', 'Guanajuato', 'Jalisco'],
  // The picture shown when a link is shared (WhatsApp, Facebook, LinkedIn...).
  shareImage: {
    path: '/og-image.png',
    width: 1200,
    height: 630,
    alt: 'Delgado Gutiérrez Abogados: asesoría y planeación estratégica legal',
  },
  year: new Date().getFullYear(),
  address,
  phone: { label: '449 793 4407', href: 'tel:+524497934407' },
  email: 'contacto@delgadoabogados.com.mx',
  whatsapp: { label: '449 102 4287', href: 'https://wa.me/524491024287' },
  officeHours,
  hours: `${officeHours.days}, ${officeHours.morning} ${officeHours.afternoon}`,
  map: {
    linkUrl: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(addressLine)}`,
    embedUrl: `https://www.google.com/maps?q=${encodeURIComponent(addressLine)}&output=embed`,
  },
  // The action every page ends with
  contactCta: { label: 'Contáctenos', to: '/contacto' },
  nav: [
    { label: 'La Firma', to: '/la-firma' },
    { label: 'Servicios', to: '/servicios' },
    ...(showTeamPage ? [{ label: 'Equipo', to: '/equipo' }] : []),
    { label: 'Publicaciones', to: '/publicaciones' },
    { label: 'Contacto', to: '/contacto' },
  ] satisfies NavItem[],
  footerNav: [
    { label: 'Enlaces de interés', to: '/enlaces' },
    { label: 'Términos y condiciones', to: '/terminos-y-condiciones' },
    { label: 'Aviso de privacidad', to: '/aviso-de-privacidad' },
  ] satisfies NavItem[],
}
