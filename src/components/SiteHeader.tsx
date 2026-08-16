import { useState } from 'react'
import { ArrowUpRight, Menu, X } from 'lucide-react'
import { Link } from 'react-router-dom'
import { getSiteContent } from '../content/site-content'
import type { Locale } from '../content/translations'
import { translations } from '../content/translations'
import { ExternalLink } from './ExternalLink'

type SiteHeaderProps = {
  locale?: Locale
  onLocaleChange?: (locale: Locale) => void
}

export function SiteHeader({
  locale = 'en',
  onLocaleChange = () => {},
}: SiteHeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false)
  const t = translations[locale].header
  const { links } = getSiteContent(locale)
  const closeMenu = () => setMenuOpen(false)
  const toggleLocale = () => onLocaleChange(locale === 'en' ? 'zh-CN' : 'en')

  return (
    <header className="site-header">
      <div className="nav-shell">
        <Link className="brand-link" to="/" aria-label={t.homeAria}>
          <img className="brand-logo" src="/tech-pilot-ai-logo-header.png" alt="Tech Pilot AI" width="240" height="52" />
        </Link>
        <nav className="primary-nav" aria-label={t.primaryNavigation}>
          <Link className="nav-optional" to="/">{t.home}</Link>
          <Link to="/services">{t.services}</Link>
          <a className="nav-optional" href="/#process">{t.process}</a>
          <ExternalLink className="nav-optional" href={links.portfolio} aria-label={t.portfolioAria}>
            {t.portfolio}
          </ExternalLink>
        </nav>
        <div className="nav-actions">
          <button className="language-toggle" type="button" onClick={toggleLocale} aria-label={t.languageToggle}>
            {t.languageLabel}
          </button>
          <ExternalLink className="button button-header" href={links.contact} aria-label={t.startProjectAria}>
            {t.letsBuild} <ArrowUpRight aria-hidden="true" size={16} />
          </ExternalLink>
        </div>
        <button className="menu-toggle" type="button" aria-controls="mobile-navigation" aria-expanded={menuOpen} aria-label={menuOpen ? t.closeMenu : t.openMenu} onClick={() => setMenuOpen((open) => !open)}>
          {menuOpen ? <X aria-hidden="true" size={21} /> : <Menu aria-hidden="true" size={21} />}
        </button>
        {menuOpen && (
          <nav className="mobile-menu" id="mobile-navigation" aria-label={t.mobileNavigation}>
            <Link to="/" onClick={closeMenu}>{t.home}</Link>
            <Link to="/services" onClick={closeMenu}>{t.services}</Link>
            <a href="/#process" onClick={closeMenu}>{t.process}</a>
            <ExternalLink href={links.portfolio} aria-label={t.portfolioAria} onClick={closeMenu}>
              {t.portfolio} <ArrowUpRight aria-hidden="true" size={15} />
            </ExternalLink>
            <ExternalLink className="mobile-menu-cta" href={links.contact} aria-label={t.startProjectAria} onClick={closeMenu}>
              {t.startProject} <ArrowUpRight aria-hidden="true" size={16} />
            </ExternalLink>
          </nav>
        )}
      </div>
    </header>
  )
}
