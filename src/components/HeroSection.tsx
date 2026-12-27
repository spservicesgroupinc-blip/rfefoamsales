import { ArrowDown } from 'lucide-react';
import { ResilientImage } from './ResilientImage';
import './HeroSection.css';

export function HeroSection() {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="page-shell hero-body">
        <div className="hero-copy">
          <p className="section-kicker hero-kicker">Family-owned equipment shop</p>
          <h1 id="hero-title">What do you need for your next job?</h1>
          <p className="hero-intro">
            Tell us what you’re spraying and what you already own. We’ll help you decide what you can reuse and what you’ll need to buy.
          </p>
          <div className="hero-actions">
            <a className="button button--primary" id="hero-primary-cta" href="#quote-form">Get a written quote</a>
            <a className="hero-secondary-link" href="#equipment">
              Browse equipment <ArrowDown size={16} aria-hidden="true" />
            </a>
          </div>
          <nav className="hero-proof" aria-label="Equipment shortcuts">
            <a href="/byot">Rig packages</a>
            <a href="#service">Parts &amp; repair</a>
            <a href="tel:3174266473">317-426-6473</a>
          </nav>
        </div>
        <ResilientImage
          className="hero-equipment-image"
          src="/assets/compare/rfe-r10-air-machine.jpg"
          alt="Blue RFE Air Machine on a wheeled frame"
          fetchPriority="high"
        />
      </div>
    </section>
  );
}
