import { fireEvent, render, screen, within } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { describe, expect, it } from 'vitest'
import { SiteHeader } from './SiteHeader'

function renderHeader() {
  render(
    <MemoryRouter>
      <SiteHeader />
    </MemoryRouter>,
  )
}

describe('responsive site navigation', () => {
  it('discloses every destination and closes after internal or external selection', () => {
    renderHeader()

    const toggle = screen.getByRole('button', {
      name: 'Open navigation menu',
    })
    expect(toggle).toHaveAttribute('aria-expanded', 'false')
    expect(
      screen.queryByRole('navigation', { name: 'Mobile navigation' }),
    ).not.toBeInTheDocument()

    fireEvent.click(toggle)

    expect(toggle).toHaveAttribute('aria-expanded', 'true')
    const mobileNav = screen.getByRole('navigation', {
      name: 'Mobile navigation',
    })
    expect(within(mobileNav).getByRole('link', { name: 'Home' })).toHaveAttribute(
      'href',
      '/',
    )
    expect(
      within(mobileNav).getByRole('link', { name: 'Services' }),
    ).toHaveAttribute('href', '/services')
    expect(
      within(mobileNav).getByRole('link', { name: 'Process' }),
    ).toHaveAttribute('href', '/#process')
    expect(
      within(mobileNav).getByRole('link', {
        name: 'Portfolio (opens in a new tab)',
      }),
    ).toHaveAttribute('href', 'https://yuan-yuan-vision-lab.vercel.app/')
    expect(
      within(mobileNav).getByRole('link', {
        name: 'Start a project on WhatsApp (opens in a new tab)',
      }),
    ).toHaveAttribute('href', 'https://wa.link/btjeel')

    fireEvent.click(within(mobileNav).getByRole('link', { name: 'Services' }))
    expect(toggle).toHaveAttribute('aria-expanded', 'false')
    expect(
      screen.queryByRole('navigation', { name: 'Mobile navigation' }),
    ).not.toBeInTheDocument()

    fireEvent.click(toggle)
    fireEvent.click(
      within(
        screen.getByRole('navigation', { name: 'Mobile navigation' }),
      ).getByRole('link', {
        name: 'Start a project on WhatsApp (opens in a new tab)',
      }),
    )
    expect(toggle).toHaveAttribute('aria-expanded', 'false')
  })
})
