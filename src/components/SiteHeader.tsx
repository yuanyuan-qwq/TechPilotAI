import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { siteContent } from '../content/site-content'
import { ExternalLink } from './ExternalLink'

export function SiteHeader() {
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
      </div>
    </header>
  )
}
