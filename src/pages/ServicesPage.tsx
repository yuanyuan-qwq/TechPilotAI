import { ArrowUpRight, Check, Mail } from 'lucide-react'
import { ExternalLink } from '../components/ExternalLink'
import { ServiceIcon } from '../components/ServiceIcon'
import { getSiteContent } from '../content/site-content'
import type { Locale } from '../content/translations'
import { translations } from '../content/translations'

export function ServicesPage({ locale }: { locale: Locale }) {
  const t = translations[locale].services
  const content = getSiteContent(locale)
  return (
    <main id="main-content" tabIndex={-1}>
      <section className="services-hero section-shell" aria-labelledby="services-title"><div><span className="eyebrow"><i /> {t.eyebrow}</span><h1 id="services-title">{t.title}</h1></div><p>{t.intro}</p></section>
      <section className="service-details section-shell" aria-label={t.detailsAria}>{content.services.map((service, index) => <article className="service-detail-card" key={service.title}><div className="detail-card-heading"><div className={`service-icon service-icon-${(index % 3) + 1}`}><ServiceIcon name={service.icon} /></div><span>{t.capability} / 0{index + 1}</span></div><h2>{service.title}</h2><p>{service.detail}</p><ul>{service.deliverables.map((deliverable) => <li key={deliverable}><Check aria-hidden="true" size={15} />{deliverable}</li>)}</ul><div className="service-future-slot"><span>{t.futureMedia}</span><small>{t.futureMediaDetail}</small></div></article>)}</section>
      <section className="services-note section-shell" aria-labelledby="responsible-title"><span className="eyebrow">{t.helperEyebrow}</span><h2 id="responsible-title">{t.helperTitle}</h2><p>{t.helperIntro}</p></section>
      <section className="service-contact section-shell" aria-labelledby="service-contact-title"><div><span className="eyebrow eyebrow-on-dark">{t.contactEyebrow}</span><h2 id="service-contact-title">{t.contactTitle}</h2><p>{t.contactIntro}</p></div><div className="button-row"><ExternalLink className="button button-light" href={content.links.contact} aria-label={t.startWhatsAppAria}>{t.startWhatsApp}<ArrowUpRight aria-hidden="true" size={18} /></ExternalLink><ExternalLink className="button button-ghost-light" href={content.links.email} newTab={false} aria-label={t.emailAria}><Mail aria-hidden="true" size={17} /> {t.emailStudio}</ExternalLink></div></section>
    </main>
  )
}
