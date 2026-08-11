import { ArrowUpRight, Check, Mail } from 'lucide-react'
import { ExternalLink } from '../components/ExternalLink'
import { ServiceIcon } from '../components/ServiceIcon'
import { siteContent } from '../content/site-content'

export function ServicesPage() {
  return (
    <main id="main-content" tabIndex={-1}>
      <section className="services-hero section-shell" aria-labelledby="services-title">
        <div>
          <span className="eyebrow"><i /> Services / capability map</span>
          <h1 id="services-title">Technical capability, shaped around the work.</h1>
        </div>
        <p>
          Choose a focused build, connect a few capabilities, or bring in technical
          support at the point your project needs it.
        </p>
      </section>

      <section className="service-details section-shell" aria-label="Service details">
        {siteContent.services.map((service, index) => (
          <article className="service-detail-card" key={service.title}>
            <div className="detail-card-heading">
              <div className={`service-icon service-icon-${(index % 3) + 1}`}>
                <ServiceIcon name={service.icon} />
              </div>
              <span>Capability / 0{index + 1}</span>
            </div>
            <h2>{service.title}</h2>
            <p>{service.detail}</p>
            <ul>
              {service.deliverables.map((deliverable) => (
                <li key={deliverable}>
                  <Check aria-hidden="true" size={15} />
                  {deliverable}
                </li>
              ))}
            </ul>
            <div className="service-future-slot">
              <span>Future case study media and link</span>
              <small>Reserved — no placeholder claims</small>
            </div>
          </article>
        ))}
      </section>

      <section className="services-note section-shell" aria-labelledby="responsible-title">
        <span className="eyebrow">Project Helper / boundaries</span>
        <h2 id="responsible-title">Support that builds the work—and the person doing it.</h2>
        <p>
          Project Helper can extend delivery capacity, shape prototypes and provide
          implementation guidance. For academic projects, support is responsible and
          learning-focused: concepts, review and debugging help are welcome; completing
          assessed work on a learner’s behalf is not.
        </p>
      </section>

      <section className="service-contact section-shell" aria-labelledby="service-contact-title">
        <div>
          <span className="eyebrow eyebrow-on-dark">Talk through the system</span>
          <h2 id="service-contact-title">Not sure which capability fits?</h2>
          <p>Start with the workflow or outcome. The technical route can follow.</p>
        </div>
        <div className="button-row">
          <ExternalLink
            className="button button-light"
            href={siteContent.links.contact}
            aria-label="Start a WhatsApp conversation (opens in a new tab)"
          >
            Start a WhatsApp conversation
            <ArrowUpRight aria-hidden="true" size={18} />
          </ExternalLink>
          <ExternalLink
            className="button button-ghost-light"
            href={siteContent.links.email}
            newTab={false}
            aria-label="Email Tech Pilot AI"
          >
            <Mail aria-hidden="true" size={17} /> Email the studio
          </ExternalLink>
        </div>
      </section>
    </main>
  )
}
