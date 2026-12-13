import { ArrowUpRight } from 'lucide-react';
import { PARTNERSHIP_AREA } from '../utils/rfeLogic';
import './LaunchPartnerCallout.css';

export function LaunchPartnerCallout() {
  return (
    <section className="lp-callout" aria-labelledby="lp-callout-title">
      <div className="lp-callout-inner">
        <div className="lp-callout-copy">
          <h2 id="lp-callout-title" className="lp-callout-kicker">Learn to run the business behind the rig.</h2>
          <p className="lp-callout-text">
            Our team helps you train on the equipment and price jobs under your own name.
            Individuals and groups {PARTNERSHIP_AREA} can apply for the partnership.
          </p>
        </div>
        <a
          href="/#launch-partner"
          className="lp-callout-button button button--primary"
          aria-label="See the Turnkey Rig Partnership"
        >
          Turnkey Rig Partnership <ArrowUpRight size={16} aria-hidden="true" />
        </a>
      </div>
    </section>
  );
}
