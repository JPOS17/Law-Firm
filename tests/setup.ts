import '@testing-library/jest-dom/vitest'
import { cleanup } from '@testing-library/react'
import { afterEach, vi } from 'vitest'

// jsdom doesn't implement scrolling and prints a "not implemented" error whenever a page
// asks for it. Stand-ins keep the test output quiet and let tests check the calls.
window.scrollTo = vi.fn()
Element.prototype.scrollIntoView = vi.fn()

// jsdom doesn't implement opening and closing dialogs either.
HTMLDialogElement.prototype.showModal = function () {
  this.open = true
}
HTMLDialogElement.prototype.close = function () {
  this.open = false
  this.dispatchEvent(new Event('close'))
}

// jsdom never loads images, so the real preloader would wait for its timeout. Resolve at once.
vi.mock('@/lib/preloadImage', () => ({
  preloadImage: () => Promise.resolve(),
  preloadImageWhenIdle: () => undefined,
}))

// Unmounts everything rendered by one test before the next starts,
// so tests can't affect each other.
afterEach(() => {
  cleanup()
})
