import { screen, within } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { values } from '@/content/values'
import { renderAt } from '../renderAt'

describe('FirmPage', () => {
  // The firm page has an "about" section.
  it('shows the about section', async () => {
    renderAt('/la-firma')

    expect(await screen.findByRole('heading', { level: 2, name: 'Quiénes somos' })).toBeVisible()
  })

  // Every value is in the slider, followed by one paragraph that sums them up.
  it('shows every value as a pillar, with one summary paragraph', async () => {
    renderAt('/la-firma')

    expect(await screen.findByRole('heading', { level: 2, name: 'Nuestros valores' })).toBeVisible()
    const region = screen.getByRole('region', { name: 'Nuestros valores' })
    const names = within(region)
      .getAllByRole('listitem')
      .map((item) => item.textContent)
    expect(names).toEqual(values.items.map((item) => item.name + item.description))
    expect(within(region).getByText(values.summary)).toBeVisible()
  })
})
