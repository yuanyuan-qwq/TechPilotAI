import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { siteContent } from '../content/site-content'
import { ExternalLink } from './ExternalLink'

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="footer-shell">
        <div className="footer-brand">
          <Link to="/" aria-label="Tech Pilot AI home">
            Tech Pilot AI
          </Link>
          <p>Practical software systems, built with a clear next move in mind.</p>
        </div>
        <nav className="footer-nav" aria-label="Footer navigation">
          <Link to="/">Home</Link>
          <Link to="/services">Services</Link>
          <ExternalLink
            href={siteContent.links.portfolio}
            aria-label="Portfolio (opens in a new tab)"
          >
            Portfolio <ArrowUpRight aria-hidden="true" size={13} />
          </ExternalLink>
          <ExternalLink
            href={siteContent.links.contact}
            aria-label="WhatsApp Tech Pilot AI (opens in a new tab)"
          >
            WhatsApp <ArrowUpRight aria-hidden="true" size={13} />
          </ExternalLink>
          <ExternalLink
            href={siteContent.links.email}
            newTab={false}
            aria-label="Email Tech Pilot AI"
          >
            Email
          </ExternalLink>
          {siteContent.links.socials.map((social) => (
            <ExternalLink
              href={social.url}
              aria-label={`${social.label} (opens in a new tab)`}
              key={social.label}
            >
              {social.label} <ArrowUpRight aria-hidden="true" size={13} />
            </ExternalLink>
          ))}
        </nav>
      </div>
      <div className="footer-base">
        <span>© 2026 Tech Pilot AI</span>
        <span>Software · Mobile · AI · Fintech</span>
      </div>
    </footer>
  )
}
