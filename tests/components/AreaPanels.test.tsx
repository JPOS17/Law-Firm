import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router'
import { describe, expect, it } from 'vitest'
import { AreaPanels } from '@/components/AreaPanels'

const services = [
  { slug: 'uno', title: 'Primero', description: 'Descripción uno' },
  { slug: 'dos', title: 'Segundo', description: 'Descripción dos' },
]

describe('AreaPanels', () => {
  it('links each area to its details on the services page', () => {
    render(
      <MemoryRouter>
        <AreaPanels services={services} />
      </MemoryRouter>,
    )

    expect(screen.getByRole('link', { name: 'Primero' })).toHaveAttribute('href', '/servicios#uno')
    expect(screen.getByRole('link', { name: 'Segundo' })).toHaveAttribute('href', '/servicios#dos')
  })
})
