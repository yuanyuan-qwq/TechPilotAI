import { act, render, screen, within } from '@testing-library/react'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { StatCounter } from './StatCounter'

let observerCallback: IntersectionObserverCallback
const disconnect = vi.fn()

class TestIntersectionObserver implements IntersectionObserver {
  readonly root = null
  readonly rootMargin = '0px'
  readonly thresholds = [0.25]

  constructor(callback: IntersectionObserverCallback) {
    observerCallback = callback
  }

  observe() {}
  unobserve() {}
  disconnect = disconnect
  takeRecords() {
    return []
  }
}

function setReducedMotion(matches: boolean) {
  Object.defineProperty(window, 'matchMedia', {
    configurable: true,
    value: vi.fn().mockReturnValue({
      matches,
      media: '(prefers-reduced-motion: reduce)',
      onchange: null,
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
      addListener: vi.fn(),
      removeListener: vi.fn(),
      dispatchEvent: vi.fn(),
    }),
  })
}

function enterViewport(element: Element) {
  act(() => {
    observerCallback(
      [
        {
          isIntersecting: true,
          intersectionRatio: 1,
          target: element,
        } as IntersectionObserverEntry,
      ],
      {} as IntersectionObserver,
    )
  })
}

describe('StatCounter', () => {
  beforeEach(() => {
    vi.useFakeTimers()
    disconnect.mockClear()
    vi.stubGlobal('IntersectionObserver', TestIntersectionObserver)
    setReducedMotion(false)
  })

  afterEach(() => {
    vi.useRealTimers()
    vi.unstubAllGlobals()
  })

  it('counts to its target only after its first viewport entry', () => {
    render(<StatCounter label="Completed Projects" target={10} />)
    const counter = screen.getByRole('status', { name: 'Completed Projects' })

    expect(within(counter).getByText('0')).toBeInTheDocument()

    enterViewport(counter)
    act(() => vi.runAllTimers())

    expect(within(counter).getByText('10')).toBeInTheDocument()
    expect(disconnect).toHaveBeenCalledTimes(1)

    enterViewport(counter)
    act(() => vi.runAllTimers())
    expect(within(counter).getByText('10')).toBeInTheDocument()
  })

  it('shows the final value immediately in reduced-motion mode', () => {
    setReducedMotion(true)
    render(<StatCounter label="Collaborative Projects" target={3} />)
    const counter = screen.getByRole('status', {
      name: 'Collaborative Projects',
    })

    enterViewport(counter)

    expect(within(counter).getByText('3')).toBeInTheDocument()
    expect(disconnect).toHaveBeenCalledTimes(1)
    expect(vi.getTimerCount()).toBe(0)
  })
})
