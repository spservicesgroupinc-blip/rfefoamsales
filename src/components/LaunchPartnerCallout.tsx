import { ArrowUpRight } from 'lucide-react';
import './LaunchPartnerCallout.css';

export function LaunchPartnerCallout() {
  return (
    <section className="lp-callout" aria-labelledby="lp-callout-title">
      <div className="lp-callout-inner">
        <div className="lp-callout-copy">
          <h2 id="lp-callout-title" className="lp-callout-kicker">Starting a spray foam business?</h2>
          <p className="lp-callout-text">
            The starter rig partnership includes hands-on equipment training. We can also help you set up your business, build your brand, estimate jobs and follow up with customers.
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
