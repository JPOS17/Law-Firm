import { act, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { ValuesSlider } from '@/components/ValuesSlider'

const items = [
  { name: 'Primero', description: 'Uno' },
  { name: 'Segundo', description: 'Dos' },
]

const current = (name: string) =>
  screen.getByRole('button', { name }).getAttribute('aria-current') === 'true'

describe('ValuesSlider', () => {
  beforeEach(() => {
    vi.useFakeTimers()
  })
  afterEach(() => {
    vi.useRealTimers()
  })

  it('moves on by itself', () => {
    render(<ValuesSlider items={items} />)

    act(() => {
      vi.advanceTimersByTime(5000)
    })
    expect(current('Segundo')).toBe(true)
  })

  it('jumps to the value whose name is clicked', () => {
    render(<ValuesSlider items={items} />)

    fireEvent.click(screen.getByRole('button', { name: 'Segundo' }))
    expect(current('Segundo')).toBe(true)
  })

  it('steps back and forth with the arrows', () => {
    render(<ValuesSlider items={items} />)

    fireEvent.click(screen.getByRole('button', { name: 'Valor anterior' }))
    expect(current('Segundo')).toBe(true)
    fireEvent.click(screen.getByRole('button', { name: 'Valor siguiente' }))
    expect(current('Primero')).toBe(true)
  })
})
