import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { ContactDetails } from '@/components/ContactDetails'
import { site } from '@/content/site'

describe('ContactDetails', () => {
  // The address is a link that opens the place in Google Maps, in a new tab.
  it('links the address to Google Maps in a new tab', () => {
    render(<ContactDetails />)

    const link = screen.getByRole('link', { name: new RegExp(site.address.street) })
    expect(link).toHaveAttribute('href', site.map.linkUrl)
    expect(link).toHaveAttribute('target', '_blank')
    expect(link).toHaveTextContent(site.address.postalCode)
  })

  // The office hours are shown.
  it('shows the office hours', () => {
    render(<ContactDetails />)

    expect(screen.getByText('Horario').parentElement).toHaveTextContent(site.hours)
  })
})
