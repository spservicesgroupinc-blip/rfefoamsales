import { ArrowUpRight } from 'lucide-react';
import './LaunchPartnerCallout.css';

export function LaunchPartnerCallout() {
  return (
    <section className="lp-callout" aria-labelledby="lp-callout-title">
      <div className="lp-callout-inner">
        <div className="lp-callout-copy">
          <h2 id="lp-callout-title" className="lp-callout-kicker">Buying your first rig? Learn on it with us.</h2>
          <p className="lp-callout-text">
            You’ll practice setup, spraying and shutdown with our team. We’ll also show you how to spot common problems and keep your rig working.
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
