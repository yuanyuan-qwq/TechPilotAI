import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { getSiteContent } from '../content/site-content'
import type { Locale } from '../content/translations'
import { translations } from '../content/translations'
import { ExternalLink } from './ExternalLink'

export function SiteFooter({ locale }: { locale: Locale }) {
  const t = translations[locale].footer
  const { links } = getSiteContent(locale)

  return (
    <footer className="site-footer">
      <div className="footer-shell">
        <div className="footer-brand">
          <Link to="/" aria-label="Tech Pilot AI home">Tech Pilot AI</Link>
          <p>{t.intro}</p>
        </div>
        <nav className="footer-nav" aria-label={t.navigation}>
          <Link to="/">{locale === 'zh-CN' ? '首页' : 'Home'}</Link>
          <Link to="/services">{locale === 'zh-CN' ? '服务' : 'Services'}</Link>
          <ExternalLink href={links.portfolio} aria-label={t.portfolioAria}>{t.portfolio} <ArrowUpRight aria-hidden="true" size={13} /></ExternalLink>
          <ExternalLink href={links.contact} aria-label={t.whatsappAria}>{t.whatsapp} <ArrowUpRight aria-hidden="true" size={13} /></ExternalLink>
          <ExternalLink href={links.email} newTab={false} aria-label={t.emailAria}>{t.email}</ExternalLink>
          {links.socials.map((social) => (
            <ExternalLink href={social.url} aria-label={t.socialAria(social.label)} key={social.label}>
              {social.label} <ArrowUpRight aria-hidden="true" size={13} />
            </ExternalLink>
          ))}
        </nav>
      </div>
      <div className="footer-base"><span>© 2026 Tech Pilot AI</span><span>{t.tagline}</span></div>
    </footer>
  )
}
