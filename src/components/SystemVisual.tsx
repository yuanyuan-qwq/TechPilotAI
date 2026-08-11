export function SystemVisual() {
  return (
    <figure className="system-visual" aria-labelledby="system-visual-caption">
      <div className="system-toolbar">
        <span className="system-dots" aria-hidden="true">
          <i />
          <i />
          <i />
        </span>
        <span>Solution architecture / concept</span>
      </div>
      <div className="system-board">
        <div className="system-flow" aria-hidden="true">
          <span className="flow-label">INPUT</span>
          <div className="flow-node flow-node-client">
            <small>CLIENT LAYER</small>
            <strong>Web + Mobile</strong>
            <span>Connected experiences</span>
          </div>
          <div className="flow-line" />
          <div className="flow-node flow-node-ai">
            <small>INTELLIGENCE</small>
            <strong>AI workflow</strong>
            <span>Purpose-built automation</span>
          </div>
          <div className="flow-line" />
          <div className="flow-node flow-node-finance">
            <small>BUSINESS RAIL</small>
            <strong>Fintech + Ops</strong>
            <span>Dependable delivery</span>
          </div>
          <span className="flow-label flow-label-output">OUTPUT</span>
        </div>
        <div className="system-status" aria-hidden="true">
          <span><i className="status-blue" /> Architecture <b>Mapped</b></span>
          <span><i className="status-green" /> Product build <b>Focused</b></span>
          <span><i className="status-violet" /> Delivery path <b>Clear</b></span>
        </div>
      </div>
      <figcaption id="system-visual-caption">
        Decorative product-system concept. This is not live product data.
      </figcaption>
    </figure>
  )
}
