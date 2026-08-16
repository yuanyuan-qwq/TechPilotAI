import type { Locale } from '../content/translations'
import { translations } from '../content/translations'

export function SystemVisual({ locale }: { locale: Locale }) {
  const t = translations[locale].visual
  return (
    <figure className="system-visual" aria-labelledby="system-visual-caption">
      <div className="system-toolbar"><span className="system-dots" aria-hidden="true"><i /><i /><i /></span><span>{t.toolbar}</span></div>
      <div className="system-board">
        <div className="system-flow" aria-hidden="true">
          <span className="flow-label">{t.input}</span>
          <div className="flow-node flow-node-client"><small>{t.clientLayer}</small><strong>{t.webMobile}</strong><span>{t.connectedExperiences}</span></div>
          <div className="flow-line" />
          <div className="flow-node flow-node-ai"><small>{t.intelligence}</small><strong>{t.aiWorkflow}</strong><span>{t.automation}</span></div>
          <div className="flow-line" />
          <div className="flow-node flow-node-finance"><small>{t.businessRail}</small><strong>{t.fintechOps}</strong><span>{t.dependableDelivery}</span></div>
          <span className="flow-label flow-label-output">{t.output}</span>
        </div>
        <div className="system-status" aria-hidden="true">
          <span><i className="status-blue" /> {t.architecture} <b>{t.mapped}</b></span>
          <span><i className="status-green" /> {t.productBuild} <b>{t.focused}</b></span>
          <span><i className="status-violet" /> {t.deliveryPath} <b>{t.clear}</b></span>
        </div>
      </div>
      <figcaption id="system-visual-caption">{t.caption}</figcaption>
    </figure>
  )
}
