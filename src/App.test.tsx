import { fireEvent, render, screen, waitFor, within } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { describe, expect, it, vi } from 'vitest'
import App from './App'

const serviceNames = [
  'Web Platforms',
  'Mobile Apps',
  'AI & Automation',
  'Fintech Workflows',
  'Internal Business Systems',
  'Outsourced Project Helper',
]

function renderRoute(route: string) {
  return render(
    <MemoryRouter initialEntries={[route]}>
      <App />
    </MemoryRouter>,
  )
}

describe('site routes', () => {
  it('renders the home command deck with working contact destinations', () => {
    renderRoute('/')

    expect(
      screen.getByRole('heading', {
        level: 1,
        name: 'Build the system behind your next move.',
      }),
    ).toBeInTheDocument()

    const main = screen.getByRole('main')
    for (const serviceName of serviceNames) {
      expect(
        within(main).getByRole('heading', { name: serviceName }),
      ).toBeInTheDocument()
    }

    expect(
      screen.getByRole('link', { name: /Discuss your project on WhatsApp/i }),
    ).toHaveAttribute('href', 'https://wa.link/btjeel')
    expect(
      within(main).getByRole('link', { name: /Email Tech Pilot AI/i }),
    ).toHaveAttribute('href', 'mailto:yuanyuanitsolution@gmail.com')
    expect(
      screen.getByRole('link', { name: /View portfolio/i }),
    ).toHaveAttribute(
      'href',
      'https://yuan-yuan-vision-lab.vercel.app/',
    )
    expect(
      screen.getByText('Reserved for future project media'),
    ).toBeInTheDocument()
  })

  it('renders detailed services at /services with clear future placeholders', () => {
    renderRoute('/services')

    expect(
      screen.getByRole('heading', {
        level: 1,
        name: 'Technical capability, shaped around the work.',
      }),
    ).toBeInTheDocument()

    const main = screen.getByRole('main')
    for (const serviceName of serviceNames) {
      expect(
        within(main).getByRole('heading', { name: serviceName }),
      ).toBeInTheDocument()
    }

    expect(
      screen.getAllByText('Future case study media and link').length,
    ).toBeGreaterThan(0)
    expect(
      screen.getByRole('link', { name: /Start a WhatsApp conversation/i }),
    ).toHaveAttribute('href', 'https://wa.link/btjeel')
  })

  it('renders every required footer social destination', () => {
    renderRoute('/')

    expect(
      screen.getByRole('link', { name: 'GitHub (opens in a new tab)' }),
    ).toHaveAttribute('href', 'https://github.com/yuanyuan-qwq')
    expect(
      screen.getByRole('link', { name: 'LinkedIn (opens in a new tab)' }),
    ).toHaveAttribute(
      'href',
      'https://www.linkedin.com/in/lum-fu-yuan-328578170/',
    )
    expect(
      screen.getByRole('link', { name: 'Facebook (opens in a new tab)' }),
    ).toHaveAttribute('href', 'https://www.facebook.com/share/1L5JDAyPru/')
    expect(
      screen.getByRole('link', { name: 'Instagram (opens in a new tab)' }),
    ).toHaveAttribute(
      'href',
      'https://www.instagram.com/techpilotai?igsh=Z3hmNGVjcXRmdHd6&utm_source=ig_contact_invite',
    )
    expect(
      screen.getByRole('link', { name: 'RedNote (opens in a new tab)' }),
    ).toHaveAttribute('href', 'http://xhslink.com/m/5KJdHunDzcu')
  })

  it('resets scroll and focuses the new main landmark only after route navigation', async () => {
    const scrollTo = vi.spyOn(window, 'scrollTo').mockImplementation(() => {})
    renderRoute('/')

    expect(scrollTo).not.toHaveBeenCalled()
    expect(screen.getByRole('main')).not.toHaveFocus()

    fireEvent.click(
      within(screen.getByRole('contentinfo')).getByRole('link', {
        name: 'Services',
      }),
    )

    await screen.findByRole('heading', {
      level: 1,
      name: 'Technical capability, shaped around the work.',
    })
    await waitFor(() => {
      expect(scrollTo).toHaveBeenCalledWith({
        top: 0,
        left: 0,
        behavior: 'auto',
      })
      expect(screen.getByRole('main')).toHaveFocus()
    })
    expect(screen.getByRole('main')).toHaveAttribute('tabindex', '-1')

    scrollTo.mockRestore()
  })
})
