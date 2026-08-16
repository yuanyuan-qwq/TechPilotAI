import { ArrowRight, ArrowUpRight, Mail } from 'lucide-react'
import { Link } from 'react-router-dom'
import { ExternalLink } from '../components/ExternalLink'
import { ServiceIcon } from '../components/ServiceIcon'
import { StatCounter } from '../components/StatCounter'
import { SystemVisual } from '../components/SystemVisual'
import { getSiteContent } from '../content/site-content'
import type { Locale } from '../content/translations'
import { translations } from '../content/translations'

export function HomePage({ locale }: { locale: Locale }) {
  const t = translations[locale].home
  const content = getSiteContent(locale)
  return (
    <main id="main-content" tabIndex={-1}>
      <section className="hero section-shell" aria-labelledby="home-title">
        <div className="hero-copy">
          <span className="eyebrow"><i /> {t.eyebrow}</span><h1 id="home-title">{t.title}</h1><p>{t.intro}</p>
          <div className="button-row">
            <ExternalLink className="button button-primary" href={content.links.contact} aria-label={t.discussProjectAria}>{t.discussProject}<ArrowUpRight aria-hidden="true" size={18} /></ExternalLink>
            <ExternalLink className="button button-secondary" href={content.links.email} newTab={false} aria-label={t.emailAria}><Mail aria-hidden="true" size={17} />{t.emailStudio}</ExternalLink>
          </div>
          <p className="hero-note">{t.note}</p>
        </div>
        <SystemVisual locale={locale} />
      </section>
      <section className="metrics-band section-shell" aria-label={t.metricsAria}>{content.metrics.map((metric) => <StatCounter key={metric.label} {...metric} target={metric.value} />)}</section>
      <section className="capabilities section-shell" aria-labelledby="capabilities-title">
        <div className="section-heading split-heading"><div><span className="eyebrow">{t.capabilityEyebrow}</span><h2 id="capabilities-title">{t.capabilityTitle}</h2></div><p>{t.capabilityIntro}</p></div>
        <div className="service-grid">{content.services.map((service, index) => <article className="service-card" key={service.title}><div className={`service-icon service-icon-${(index % 3) + 1}`}><ServiceIcon name={service.icon} /></div><div><h3>{service.title}</h3><p>{service.summary}</p></div><span className="service-index">0{index + 1}</span></article>)}</div>
        <Link className="text-link" to="/services">{t.exploreServices} <ArrowRight aria-hidden="true" size={17} /></Link>
      </section>
      <section className="process-section" id="process" aria-labelledby="process-title"><div className="section-shell"><div className="section-heading"><span className="eyebrow eyebrow-on-dark">{t.processEyebrow}</span><h2 id="process-title">{t.processTitle}</h2></div><div className="process-grid">{content.process.map((phase, index) => <article className="process-step" key={phase.step}><span>{phase.step}</span><h3>{phase.title}</h3><p>{phase.description}</p>{index < content.process.length - 1 && <ArrowRight className="process-arrow" aria-hidden="true" size={19} />}</article>)}</div></div></section>
      <section className="future-feature section-shell" aria-labelledby="future-title"><div className="future-copy"><span className="eyebrow">{t.futureEyebrow}</span><h2 id="future-title">{t.futureTitle}</h2><p>{t.futureIntro}</p><ExternalLink className="text-link" href={content.links.portfolio} aria-label={t.viewPortfolioAria}>{t.viewPortfolio} <ArrowUpRight aria-hidden="true" size={17} /></ExternalLink></div><div className="future-media" role="img" aria-label={t.futureMediaAria}><div className="media-corner media-corner-one" aria-hidden="true" /><div className="media-corner media-corner-two" aria-hidden="true" /><span>{t.futureMediaTitle}</span><small>{t.futureMediaDetail}</small></div></section>
      <section className="closing-cta section-shell" aria-labelledby="closing-title"><span className="eyebrow">{t.closingEyebrow}</span><h2 id="closing-title">{t.closingTitle}</h2><p>{t.closingIntro}</p><ExternalLink className="button button-primary" href={content.links.contact} aria-label={t.startConversationAria}>{t.startConversation} <ArrowUpRight aria-hidden="true" size={18} /></ExternalLink></section>
    </main>
  )
}
