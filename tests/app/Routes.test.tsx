import { fireEvent, screen, waitFor } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { contactPage } from '@/content/pages/contact'
import { firmPage } from '@/content/pages/firm'
import { homePage } from '@/content/pages/home'
import { linksPage } from '@/content/pages/links'
import { notFoundPage } from '@/content/pages/notFound'
import { privacyPage } from '@/content/pages/privacy'
import { publicationsPage } from '@/content/pages/publications'
import { servicesPage } from '@/content/pages/services'
import { teamPage } from '@/content/pages/team'
import { termsPage } from '@/content/pages/terms'
import { posts } from '@/content/posts'
import { showTeamPage, site } from '@/content/site'
import { renderAt } from '../renderAt'

// The heading shown by NotFoundPage. Update this if page title changes.
const NOT_FOUND_HEADING = 'Página no encontrada'

describe('routes', () => {
  // Runs once per item in site.nav. Every link in the header must lead to a real
  // page (not the not-found page), and that page must have exactly one <h1>.
  it.each(site.nav)('has a real page for the "$label" nav link', async ({ to }) => {
    renderAt(to)

    const heading = await screen.findByRole('heading', { level: 1 })
    expect(heading).not.toHaveTextContent(NOT_FOUND_HEADING)
  })

  // Same check for the links in the footer.
  it.each(site.footerNav)('has a real page for the "$label" footer link', async ({ to }) => {
    renderAt(to)

    const heading = await screen.findByRole('heading', { level: 1 })
    expect(heading).not.toHaveTextContent(NOT_FOUND_HEADING)
  })

  // An address with no matching route should fall through to the catch-all route.
  it('renders the not-found page for unknown paths', async () => {
    renderAt('/does-not-exist')

    expect(await screen.findByRole('heading', { level: 1, name: NOT_FOUND_HEADING })).toBeVisible()
  })

  // The root path ("/") should show the home page.
  it('renders the home page at the root path', async () => {
    renderAt('/')

    expect(
      await screen.findByRole('heading', { level: 1, name: homePage.hero.title }),
    ).toBeVisible()
  })

  // The "/la-firma" route should show the firm page with its own heading.
  it('renders the firm page at /la-firma', async () => {
    renderAt('/la-firma')

    expect(await screen.findByRole('heading', { level: 1, name: 'Nuestra Firma' })).toBeVisible()
  })

  // The "/equipo" route should show the team page with its own heading.
  it.runIf(showTeamPage)('renders the team page at /equipo', async () => {
    renderAt('/equipo')

    expect(await screen.findByRole('heading', { level: 1, name: 'Nuestro Equipo' })).toBeVisible()
  })

  // While it is switched off, its address leads nowhere.
  it.runIf(!showTeamPage)('has no team page while it is switched off', async () => {
    renderAt('/equipo')

    expect(await screen.findByRole('heading', { level: 1, name: NOT_FOUND_HEADING })).toBeVisible()
  })

  // The "/contacto" route should show the contact page with its own heading.
  it('renders the contact page at /contacto', async () => {
    renderAt('/contacto')

    expect(await screen.findByRole('heading', { level: 1, name: 'Contáctenos' })).toBeVisible()
  })

  // The "/servicios" route should show the services page with its own heading.
  it('renders the services page at /servicios', async () => {
    renderAt('/servicios')

    expect(
      await screen.findByRole('heading', { level: 1, name: 'Nuestros Servicios' }),
    ).toBeVisible()
  })

  // Clicking the home page button should actually land on the contact page.
  // This catches a wrong address, like "/contact" instead of "/contacto".
  it('sends the home page call to action to the contact page', async () => {
    renderAt('/')

    fireEvent.click(await screen.findByRole('link', { name: homePage.hero.cta.label }))

    expect(await screen.findByRole('heading', { level: 1, name: 'Contáctenos' })).toBeVisible()
  })

  // Each page sets its own browser tab title ("<page's search title> | <firm name>").
  it.each([
    ['/', homePage.seo.title],
    ['/la-firma', firmPage.seo.title],
    ['/servicios', servicesPage.seo.title],
    ...(showTeamPage ? [['/equipo', teamPage.seo.title]] : []),
    ['/publicaciones', publicationsPage.seo.title],
    ['/contacto', contactPage.seo.title],
    ['/enlaces', linksPage.seo.title],
    ['/terminos-y-condiciones', termsPage.seo.title],
    ['/aviso-de-privacidad', privacyPage.seo.title],
    ['/does-not-exist', notFoundPage.title],
  ])('sets the tab title at %s', async (path, pageTitle) => {
    renderAt(path)

    await waitFor(() => expect(document.title).toBe(`${pageTitle} | ${site.name}`))
  })
})

describe('publication routes', () => {
  // The publications list should show every post as a link to that post's own address.
  it('lists every post with a link to its page', async () => {
    renderAt('/publicaciones')

    for (const post of posts) {
      const link = await screen.findByRole('link', { name: post.title })
      expect(link).toHaveAttribute('href', `/publicaciones/${post.slug}`)
    }
  })

  // Each post address should show that post's article, and use its title for the tab.
  it.each(posts)('shows the article at /publicaciones/$slug', async ({ slug, title }) => {
    renderAt(`/publicaciones/${slug}`)

    expect(await screen.findByRole('heading', { level: 1, name: title })).toBeVisible()
    await waitFor(() => expect(document.title).toBe(`${title} | ${site.name}`))
  })

  // A post address that doesn't exist should show the not-found page, not a broken article.
  it('shows the not-found page for an unknown article', async () => {
    renderAt('/publicaciones/no-existe')

    expect(await screen.findByRole('heading', { level: 1, name: NOT_FOUND_HEADING })).toBeVisible()
  })
})
