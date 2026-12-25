import { ArrowUpRight } from 'lucide-react';
import './LaunchPartnerCallout.css';

export function LaunchPartnerCallout() {
  return (
    <section className="lp-callout" aria-labelledby="lp-callout-title">
      <div className="lp-callout-inner">
        <div className="lp-callout-copy">
          <h2 id="lp-callout-title" className="lp-callout-kicker">Starting out? Ask about the starter rig partnership.</h2>
          <p className="lp-callout-text">
            Partners get hands-on training. We go over every cost before you commit.
          </p>
        </div>
        <a
          href="/launch-partner"
          className="lp-callout-button button button--primary"
        >
          Apply for the partnership <ArrowUpRight size={16} aria-hidden="true" />
        </a>
      </div>
    </section>
  );
}
