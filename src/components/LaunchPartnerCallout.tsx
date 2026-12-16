import { ArrowUpRight } from 'lucide-react';
import './LaunchPartnerCallout.css';

export function LaunchPartnerCallout() {
  return (
    <section className="lp-callout" aria-labelledby="lp-callout-title">
      <div className="lp-callout-inner">
        <div className="lp-callout-copy">
          <h2 id="lp-callout-title" className="lp-callout-kicker">Considering your first rig?</h2>
          <p className="lp-callout-text">
            Bring us your building plans or an upcoming job. The starter rig partnership includes hands-on training in operation and maintenance.
          </p>
        </div>
        <a
          href="/launch-partner"
          className="lp-callout-button button button--primary"
        >
          Tell us about your projects <ArrowUpRight size={16} aria-hidden="true" />
        </a>
      </div>
    </section>
  );
}
