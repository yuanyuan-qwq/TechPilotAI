import { useState } from 'react'
import { ArrowUpRight, Menu, X } from 'lucide-react'
import { Link } from 'react-router-dom'
import { siteContent } from '../content/site-content'
import { ExternalLink } from './ExternalLink'

export function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false)
  const closeMenu = () => setMenuOpen(false)

  return (
    <header className="site-header">
      <div className="nav-shell">
        <Link className="brand-link" to="/" aria-label="Tech Pilot AI home">
          <img
            className="brand-logo"
            src="/tech-pilot-ai-logo-header.png"
            alt="Tech Pilot AI"
            width="240"
            height="52"
          />
        </Link>
        <nav className="primary-nav" aria-label="Primary navigation">
          <Link className="nav-optional" to="/">
            Home
          </Link>
          <Link to="/services">Services</Link>
          <a className="nav-optional" href="/#process">
            Process
          </a>
          <ExternalLink
            className="nav-optional"
            href={siteContent.links.portfolio}
            aria-label="Portfolio (opens in a new tab)"
          >
            Portfolio
          </ExternalLink>
        </nav>
        <ExternalLink
          className="button button-header"
          href={siteContent.links.contact}
          aria-label="Start a project on WhatsApp (opens in a new tab)"
        >
          Let&apos;s build
          <ArrowUpRight aria-hidden="true" size={16} />
        </ExternalLink>
        <button
          className="menu-toggle"
          type="button"
          aria-controls="mobile-navigation"
          aria-expanded={menuOpen}
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? (
            <X aria-hidden="true" size={21} />
          ) : (
            <Menu aria-hidden="true" size={21} />
          )}
        </button>
        {menuOpen && (
          <nav
            className="mobile-menu"
            id="mobile-navigation"
            aria-label="Mobile navigation"
          >
            <Link to="/" onClick={closeMenu}>
              Home
            </Link>
            <Link to="/services" onClick={closeMenu}>
              Services
            </Link>
            <a href="/#process" onClick={closeMenu}>
              Process
            </a>
            <ExternalLink
              href={siteContent.links.portfolio}
              aria-label="Portfolio (opens in a new tab)"
              onClick={closeMenu}
            >
              Portfolio <ArrowUpRight aria-hidden="true" size={15} />
            </ExternalLink>
            <ExternalLink
              className="mobile-menu-cta"
              href={siteContent.links.contact}
              aria-label="Start a project on WhatsApp (opens in a new tab)"
              onClick={closeMenu}
            >
              Start a project <ArrowUpRight aria-hidden="true" size={16} />
            </ExternalLink>
          </nav>
        )}
      </div>
    </header>
  )
}
