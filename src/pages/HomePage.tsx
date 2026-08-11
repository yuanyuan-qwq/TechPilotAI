import { ArrowRight, ArrowUpRight, Mail } from 'lucide-react'
import { Link } from 'react-router-dom'
import { ExternalLink } from '../components/ExternalLink'
import { ServiceIcon } from '../components/ServiceIcon'
import { StatCounter } from '../components/StatCounter'
import { SystemVisual } from '../components/SystemVisual'
import { siteContent } from '../content/site-content'

export function HomePage() {
  return (
    <main id="main-content" tabIndex={-1}>
      <section className="hero section-shell" aria-labelledby="home-title">
        <div className="hero-copy">
          <span className="eyebrow"><i /> Custom software · AI systems</span>
          <h1 id="home-title">Build the system behind your next move.</h1>
          <p>
            Web platforms, mobile apps, AI automation and fintech workflows—designed
            to turn demanding operations into dependable products.
          </p>
          <div className="button-row">
            <ExternalLink
              className="button button-primary"
              href={siteContent.links.contact}
              aria-label="Discuss your project on WhatsApp (opens in a new tab)"
            >
              Discuss your project
              <ArrowUpRight aria-hidden="true" size={18} />
            </ExternalLink>
            <ExternalLink
              className="button button-secondary"
              href={siteContent.links.email}
              newTab={false}
              aria-label="Email Tech Pilot AI"
            >
              <Mail aria-hidden="true" size={17} />
              Email the studio
            </ExternalLink>
          </div>
          <p className="hero-note">Direct scope. Practical build path. No inflated promises.</p>
        </div>
        <SystemVisual />
      </section>

      <section className="metrics-band section-shell" aria-label="Project metrics">
        {siteContent.metrics.map((metric) => (
          <StatCounter key={metric.label} {...metric} target={metric.value} />
        ))}
      </section>

      <section className="capabilities section-shell" aria-labelledby="capabilities-title">
        <div className="section-heading split-heading">
          <div>
            <span className="eyebrow">Build capability</span>
            <h2 id="capabilities-title">Technical delivery, without the noise.</h2>
          </div>
          <p>
            Focused engineering across customer products, operational systems and
            hands-on implementation support.
          </p>
        </div>
        <div className="service-grid">
          {siteContent.services.map((service, index) => (
            <article className="service-card" key={service.title}>
              <div className={`service-icon service-icon-${(index % 3) + 1}`}>
                <ServiceIcon name={service.icon} />
              </div>
              <div>
                <h3>{service.title}</h3>
                <p>{service.summary}</p>
              </div>
              <span className="service-index">0{index + 1}</span>
            </article>
          ))}
        </div>
        <Link className="text-link" to="/services">
          Explore all services <ArrowRight aria-hidden="true" size={17} />
        </Link>
      </section>

      <section className="process-section" id="process" aria-labelledby="process-title">
        <div className="section-shell">
          <div className="section-heading">
            <span className="eyebrow eyebrow-on-dark">Delivery sequence</span>
            <h2 id="process-title">A clear route from problem to working product.</h2>
          </div>
          <div className="process-grid">
            {siteContent.process.map((phase, index) => (
              <article className="process-step" key={phase.step}>
                <span>{phase.step}</span>
                <h3>{phase.title}</h3>
                <p>{phase.description}</p>
                {index < siteContent.process.length - 1 && (
                  <ArrowRight className="process-arrow" aria-hidden="true" size={19} />
                )}
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="future-feature section-shell" aria-labelledby="future-title">
        <div className="future-copy">
          <span className="eyebrow">Field notes / reserved</span>
          <h2 id="future-title">The work will speak here.</h2>
          <p>
            This space is intentionally reserved for a future project walkthrough,
            product image or team story—once there is real evidence worth showing.
          </p>
          <ExternalLink
            className="text-link"
            href={siteContent.links.portfolio}
            aria-label="View portfolio (opens in a new tab)"
          >
            View current portfolio <ArrowUpRight aria-hidden="true" size={17} />
          </ExternalLink>
        </div>
        <div className="future-media" role="img" aria-label="Reserved for future project media">
          <div className="media-corner media-corner-one" aria-hidden="true" />
          <div className="media-corner media-corner-two" aria-hidden="true" />
          <span>Reserved for future project media</span>
          <small>Project image · Product film · Build story</small>
        </div>
      </section>

      <section className="closing-cta section-shell" aria-labelledby="closing-title">
        <span className="eyebrow">Next move</span>
        <h2 id="closing-title">Have a system in mind?</h2>
        <p>Bring the problem. We’ll map a practical way to build it.</p>
        <ExternalLink
          className="button button-primary"
          href={siteContent.links.contact}
          aria-label="Start a WhatsApp conversation (opens in a new tab)"
        >
          Start a conversation <ArrowUpRight aria-hidden="true" size={18} />
        </ExternalLink>
      </section>
    </main>
  )
}
