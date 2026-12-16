import { FEATURES, STEPS } from '../data/mockData';

export default function FeaturesAndSteps() {
  return (
    <>
      <section className="section" id="features">
        <div className="container">
          <div className="section-head">
            <span className="sticker sticker-coral">TOOLS</span>
            <h2>Built for everyday writing</h2>
            <p className="section-sub">Four tools, one focused workspace.</p>
          </div>

          <div className="grid grid-4">
            {FEATURES.map((item) => (
              <article key={item.title} className={`nb-card feature-card ${item.colorClass}`}>
                <span className="feature-icon" aria-hidden="true">{item.icon}</span>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-tinted" id="how-it-works">
        <div className="container">
          <div className="section-head">
            <span className="sticker">WORKFLOW</span>
            <h2>How it works</h2>
            <p className="section-sub">Three simple steps, zero learning curve.</p>
          </div>

          <div className="grid grid-3">
            {STEPS.map((step) => (
              <div key={step.num} className="nb-card step-card">
                <span className="step-badge">{step.num}</span>
                <h3>{step.title}</h3>
                <p>{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
