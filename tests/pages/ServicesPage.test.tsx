import { screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'
import { services } from '@/content/services'
import { renderAt } from '../renderAt'

describe('ServicesPage', () => {
  // Unlike the home page, this page lists every service, each as a heading.
  it('lists every service', async () => {
    renderAt('/servicios')

    expect(
      await screen.findByRole('heading', { level: 2, name: 'Áreas de práctica' }),
    ).toBeVisible()
    for (const service of services) {
      expect(screen.getByRole('heading', { level: 3, name: service.title })).toBeVisible()
    }
  })

  // Each area has an anchor, so the home page can link straight to it.
  it('gives every area an anchor that matches its slug', async () => {
    renderAt('/servicios')

    for (const service of services) {
      expect(await screen.findByRole('heading', { level: 3, name: service.title })).toHaveAttribute(
        'id',
        service.slug,
      )
    }
  })

  // Nothing is open at first. Choosing an area shows its details, and going back hides them.
  it('opens the details of the clicked area and closes them again', async () => {
    renderAt('/servicios')
    const user = userEvent.setup({ delay: null })
    const card = await screen.findByRole('button', { name: services[1]?.title })

    await user.click(card)
    const details = screen.getByRole('region', { name: services[1]?.title })
    expect(details).not.toHaveAttribute('inert')

    await user.click(screen.getByRole('button', { name: /Todas las áreas/ }))
    expect(details).toHaveAttribute('inert')
    expect(card).toHaveFocus()
  })

  // The entrance animation belongs to clicks on this page, not to links from elsewhere.
  it('animates the details after a click, but not when arriving from a link', async () => {
    renderAt(`/servicios#${services[2]?.slug}`)
    const user = userEvent.setup({ delay: null })
    const details = await screen.findByRole('region', { name: services[2]?.title })
    expect(details.parentElement).toHaveAttribute('data-animate', 'false')

    await user.click(screen.getByRole('button', { name: /Todas las áreas/ }))
    await user.click(screen.getByRole('button', { name: services[1]?.title }))
    expect(details.parentElement).toHaveAttribute('data-animate', 'true')
  })

  // Arriving from a link like /servicios#area-de-practica-3 opens that area.
  it('opens the area named in the address', async () => {
    const target = services[2]
    renderAt(`/servicios#${target?.slug}`)

    expect(await screen.findByRole('region', { name: target?.title })).toBeVisible()
  })

  // The page ends with a call to action that leads to the contact page.
  it('ends with a call to action that leads to the contact page', async () => {
    renderAt('/servicios')

    expect(await screen.findByRole('link', { name: 'Contáctenos' })).toHaveAttribute(
      'href',
      '/contacto',
    )
  })
})
