import { ArrowUpRight } from 'lucide-react';
import './LaunchPartnerCallout.css';

export function LaunchPartnerCallout() {
  return (
    <section className="lp-callout" aria-labelledby="lp-callout-title">
      <div className="lp-callout-inner">
        <div className="lp-callout-copy">
          <p id="lp-callout-title" className="lp-callout-kicker">
            Want a full turnkey 7×16 trailer rig, hands-on shop training, and 12–48 month coaching from a family-owned
            shop that actually wants to see you succeed?
          </p>
          <p className="lp-callout-text">
            Explore the <strong>Turnkey Rig Partnership</strong> →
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
