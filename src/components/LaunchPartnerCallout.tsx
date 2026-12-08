import { ArrowUpRight } from 'lucide-react';
import './LaunchPartnerCallout.css';

export function LaunchPartnerCallout() {
  return (
    <section className="lp-callout" aria-labelledby="lp-callout-title">
      <div className="lp-callout-inner">
        <div className="lp-callout-copy">
          <p id="lp-callout-title" className="lp-callout-kicker">
            Want a full turnkey 7×16 trailer rig, hands-on shop training &amp; 12-month business coaching for $24,950 upfront?
          </p>
          <p className="lp-callout-text">
            See the <strong>1-Spot Launch Partner Offer</strong> →
          </p>
        </div>
        <a
          href="/launch-partner"
          className="lp-callout-button button button--primary"
          aria-label="See the 1-Spot Launch Partner Offer"
        >
          Launch Partner Offer <ArrowUpRight size={16} aria-hidden="true" />
        </a>
      </div>
    </section>
  );
}
