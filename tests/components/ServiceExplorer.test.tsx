import { act, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { createMemoryRouter } from 'react-router'
import { RouterProvider } from 'react-router/dom'
import { describe, expect, it } from 'vitest'
import { ServiceExplorer } from '@/components/ServiceExplorer'

const services = [
  { slug: 'uno', title: 'Primero', description: 'Descripción uno' },
  {
    slug: 'dos',
    title: 'Segundo',
    description: 'Descripción dos',
    image: { src: 'dos.webp', alt: 'Foto dos' },
  },
]

function renderExplorer() {
  const router = createMemoryRouter([
    { path: '*', element: <ServiceExplorer services={services} /> },
  ])
  render(<RouterProvider router={router} />)
  return router
}

describe('ServiceExplorer', () => {
  it('shows the photo and description of the chosen area', async () => {
    renderExplorer()

    await userEvent.click(screen.getByRole('button', { name: 'Segundo' }))
    expect(screen.getByRole('img', { name: 'Foto dos' })).toBeInTheDocument()
    expect(screen.getByText('Descripción dos')).toBeVisible()
  })

  it('follows the address when it changes', async () => {
    const router = renderExplorer()

    await act(async () => {
      await router.navigate('/#dos')
    })
    expect(screen.getByRole('region', { name: 'Segundo' })).toBeVisible()
  })
})
