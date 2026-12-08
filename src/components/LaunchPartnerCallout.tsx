import { ArrowUpRight } from 'lucide-react';
import './LaunchPartnerCallout.css';

export function LaunchPartnerCallout() {
  return (
    <section className="lp-callout" aria-labelledby="lp-callout-title">
      <div className="lp-callout-inner">
        <div className="lp-callout-copy">
          <p id="lp-callout-title" className="lp-callout-kicker">
            Want hands-on shop training &amp; 1–3 year business coaching built into your rig launch?
          </p>
          <p className="lp-callout-text">
            See the <strong>1-Spot $25K Launch Partner Offer</strong> →
          </p>
        </div>
        <a
          href="/launch-partner"
          className="lp-callout-button button button--primary"
          aria-label="See the 1-Spot $25K Launch Partner Offer"
        >
          Launch Partner Offer <ArrowUpRight size={16} aria-hidden="true" />
        </a>
      </div>
    </section>
  );
}
