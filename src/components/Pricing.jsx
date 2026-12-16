import { useState } from 'react';
import { PLANS } from '../data/mockData';

export default function Pricing() {
  const [yearly, setYearly] = useState(false);

  return (
    <section className="section" id="pricing">
      <div className="container">
        <div className="section-head">
          <span className="sticker sticker-coral">PRICING</span>
          <h2>Simple pricing</h2>
          <p className="section-sub">Start free, upgrade whenever your inbox gets busy.</p>
        </div>

        <div className="billing-row">
          <span>Monthly</span>
          <button
            className={`nb-switch ${yearly ? 'is-yearly' : ''}`}
            type="button"
            role="switch"
            aria-checked={yearly}
            aria-label="Toggle yearly billing"
            onClick={() => setYearly((prev) => !prev)}
          />
          <span>
            Yearly <span className="tag tag-mint">–20%</span>
          </span>
        </div>

        <div className="grid grid-3">
          {PLANS.map((plan) => (
            <article
              key={plan.name}
              className={`nb-card plan-card ${plan.popular ? 'plan-popular' : ''}`}
            >
              {plan.popular && <span className="popular-tag">POPULAR</span>}
              <h3>{plan.name}</h3>
              <div className="price">
                ${yearly ? plan.yearly : plan.monthly}
                <small>{plan.unit}</small>
              </div>
              <ul>
                {plan.features.map((feat) => (
                  <li key={feat}>{feat}</li>
                ))}
              </ul>
              <a
                className={`btn ${plan.popular ? 'btn-primary' : 'btn-secondary'} btn-full`}
                href="#join"
              >
                {plan.cta}
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
