import { ArrowDown } from 'lucide-react';
import { ResilientImage } from './ResilientImage';
import './HeroSection.css';

export function HeroSection() {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="page-shell hero-body">
        <div className="hero-copy">
          <p className="section-kicker hero-kicker">Family-owned equipment shop</p>
          <h1 id="hero-title">Spray foam equipment for independent contractors.</h1>
          <p className="hero-intro">
            Tell us what you spray, how far you run hose and what you already own. We’ll help you decide what to keep, what to add and what it’ll cost.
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
            <a href="tel:2604149691">260-414-9691</a>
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
