import { useEffect } from 'react';

export function TurnkeyHeroFadeIn() {
  useEffect(() => {
    // Ensure the hero content is visible once mounted (fallback for reduced-motion / JS-disabled).
    document.querySelectorAll('.turnkey-hero__animate').forEach((el) => {
      el.setAttribute('style', (el.getAttribute('style') || '') + '; opacity: 1; visibility: visible;');
    });
  }, []);

  return (
    <section
      className="turnkey-hero"
      id="turnkey-hero"
      aria-labelledby="turnkey-hero-title"
    >
      {/* Backdrop layer — real equipment image with fade-and-settle animation */}
      <div className="turnkey-hero__backdrop" aria-hidden="true">
        <img
          className="turnkey-hero__backdrop-image"
          src="/assets/landing/r10-workshop.webp"
          alt=""
          loading="eager"
          decoding="async"
        />
        <div className="turnkey-hero__overlay" />
        <div className="turnkey-hero__bottom-fade" />
      </div>

      {/* Content layer */}
      <div className="turnkey-hero__content page-shell">
        <div className="turnkey-hero__copy">
          {/* 0.15s — thin gold-to-red accent rule */}
          <div
            className="turnkey-hero__rule turnkey-hero__animate"
            style={{ animationDelay: '0.15s' }}
            aria-hidden="true"
          />

          {/* 0.22s — slanted red eyebrow pill */}
          <p className="turnkey-hero__kicker turnkey-hero__animate" style={{ animationDelay: '0.22s' }}>
            <span className="turnkey-hero__pill">
              <span className="turnkey-hero__pill-text">FAMILY-OWNED SHOP &bull; TURNKEY RIG PARTNERSHIP</span>
            </span>
          </p>

          {/* 0.38s — H1 + gold-highlighted sub-headline */}
          <h1 id="turnkey-hero-title" className="turnkey-hero__h1 turnkey-hero__animate" style={{ animationDelay: '0.38s' }}>
            Turnkey Rig Partnership
          </h1>
          <p className="turnkey-hero__subhead turnkey-hero__animate" style={{ animationDelay: '0.38s' }}>
            Start Your Own Spray Foam Company for <span className="turnkey-hero__gold">$24,950</span> Upfront — Not $60,000+.
          </p>

          {/* 0.58s — warm, honest subcopy */}
          <p className="turnkey-hero__body turnkey-hero__animate" style={{ animationDelay: '0.58s' }}>
            We&rsquo;re a family-owned equipment shop that actually cares about helping hardworking people build something of their own. Get a full, wet-tested 7&times;16 turnkey trailer rig, hands-on shop training, and 12 months of honest bidding and business coaching &mdash; under your own company name, with zero permanent royalties.
          </p>

          {/* 0.78s&ndash;0.98s — staggered proof tiles */}
          <div className="turnkey-hero__proof-grid turnkey-hero__animate" style={{ animationDelay: '0.78s' }}>
            <div className="turnkey-hero__proof-tile turnkey-hero__animate" style={{ animationDelay: '0.80s' }}>
              <span className="turnkey-hero__proof-big">$24,950</span>
              <span className="turnkey-hero__proof-label">Upfront Entry</span>
            </div>
            <div className="turnkey-hero__proof-tile turnkey-hero__animate" style={{ animationDelay: '0.86s' }}>
              <span className="turnkey-hero__proof-big">12 Months</span>
              <span className="turnkey-hero__proof-label">$48,950 Capped Total</span>
            </div>
            <div className="turnkey-hero__proof-tile turnkey-hero__animate" style={{ animationDelay: '0.92s' }}>
              <span className="turnkey-hero__proof-big">100% Yours</span>
              <span className="turnkey-hero__proof-label">Full 7&times;16 Rig &amp; Brand</span>
            </div>
          </div>

          {/* 1.05s — dual CTAs */}
          <div className="turnkey-hero__ctas turnkey-hero__animate" style={{ animationDelay: '1.05s' }}>
            <a href="/launch-partner" className="turnkey-hero__cta turnkey-hero__cta--primary">
              Explore the Turnkey Rig Partnership &rarr;
            </a>
            <a href="tel:2604149691" className="turnkey-hero__cta turnkey-hero__cta--secondary">
              Call Our Family Shop: 260-414-9691
            </a>
          </div>

          {/* 1.20s — equipment-catalog jump link */}
          <p className="turnkey-hero__jump turnkey-hero__animate" style={{ animationDelay: '1.20s' }}>
            Already running a rig? <a href="#equipment" className="turnkey-hero__jump-link">Browse Direct Equipment, Guns &amp; Heated Hose &darr;</a>
          </p>
        </div>
      </div>
    </section>
  );
}
