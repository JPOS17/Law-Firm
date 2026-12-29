import { screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import { homePage } from '@/content/pages/home'
import { publicationsPage } from '@/content/pages/publications'
import { renderAt } from '../renderAt'

describe('scrolling between pages', () => {
  // A new page should start at the top, not at the scroll position of the previous one.
  it('scrolls to the top when the visitor goes to another page', async () => {
    const scrollTo = vi.spyOn(window, 'scrollTo')
    renderAt('/')
    const user = userEvent.setup()
    await screen.findByRole('heading', { level: 1, name: homePage.hero.title })
    scrollTo.mockClear()

    await user.click(screen.getByRole('link', { name: 'Publicaciones' }))
    await screen.findByRole('heading', { level: 1, name: publicationsPage.title })

    expect(scrollTo).toHaveBeenCalledWith(0, 0)
  })
})
