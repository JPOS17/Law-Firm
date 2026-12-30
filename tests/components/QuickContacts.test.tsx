import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { QuickContacts } from '@/components/QuickContacts'
import { site } from '@/content/site'

describe('QuickContacts', () => {
  it('links the phone number and the email address', () => {
    render(<QuickContacts />)

    expect(screen.getByRole('link', { name: /Teléfono/ })).toHaveAttribute('href', site.phone.href)
    expect(screen.getByRole('link', { name: /Correo/ })).toHaveAttribute(
      'href',
      `mailto:${site.email}`,
    )
  })

  it('links to WhatsApp in a new tab', () => {
    render(<QuickContacts />)

    const link = screen.getByRole('link', { name: /WhatsApp/ })
    expect(link).toHaveAttribute('href', site.whatsapp.href)
    expect(link).toHaveAttribute('target', '_blank')
    expect(link).toHaveAttribute('rel', expect.stringContaining('noopener'))
  })
})
