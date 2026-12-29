import { act, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { HeroSlides } from '@/components/HeroSlides'

const slides = [{ src: '/uno.jpg' }, { src: '/dos.jpg' }]

const current = (name: string) =>
  screen.getByRole('button', { name }).getAttribute('aria-current') === 'true'

describe('HeroSlides', () => {
  beforeEach(() => {
    vi.useFakeTimers()
  })
  afterEach(() => {
    vi.useRealTimers()
  })

  it('moves on to the next photo by itself', () => {
    render(<HeroSlides slides={slides} />)

    act(() => {
      vi.advanceTimersByTime(6000)
    })
    expect(current('Foto 2')).toBe(true)
  })

  it('jumps to the photo that is clicked', () => {
    render(<HeroSlides slides={slides} />)

    fireEvent.click(screen.getByRole('button', { name: 'Foto 2' }))
    expect(current('Foto 2')).toBe(true)
  })
})
