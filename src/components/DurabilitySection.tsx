import { ArrowUpRight, Minus, Plus } from 'lucide-react';
import { DURABILITY_PILLARS } from '../data/equipment';
import './DurabilitySection.css';

export function DurabilitySection() {
  return (
    <section id="durability" className="durability-section section-space" aria-labelledby="durability-title">
      <div className="page-shell durability-layout">
        <div className="durability-heading">
          <p className="section-kicker">Field durability</p>
          <h2 id="durability-title" className="section-title">
            Keep your rig <span>running.</span>
          </h2>
          <p className="section-intro">
            A breakdown costs crew time. Get spray foam equipment you can service, parts from the shop
            that knows which ones fit, and repair help when you need it.
          </p>
        </div>

        <div className="durability-visual">
          <div className="durability-photo-frame">
            <img
              src="/assets/landing/framed-jobsite.webp"
              alt="A heavy hose crosses the floor of a wood-framed jobsite."
              className="durability-photo"
              width={1400}
              height={933}
              loading="lazy"
              decoding="async"
            />
          </div>
        </div>

        <div className="durability-content">
          <div className="durability-details">
            {DURABILITY_PILLARS.map((pillar, index) => (
              <details key={pillar.number} name="rfe-durability" open={index === 0}>
                <summary>
                  <span>
                    <span className="durability-row-title">{pillar.title}</span>
                    <span className="durability-row-metric">{pillar.metric}</span>
                  </span>
                  <span className="durability-disclosure" aria-hidden="true">
                    <Plus className="durability-plus" size={17} />
                    <Minus className="durability-minus" size={17} />
                  </span>
                </summary>
                <div className="durability-detail-text">
                  <p>{pillar.detail}</p>
                  <p>{pillar.guarantee}</p>
                </div>
              </details>
            ))}
          </div>

          <a className="button button--outline-light" href="#service-form">
            Request service <ArrowUpRight size={18} aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
