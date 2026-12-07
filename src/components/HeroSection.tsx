import { Fragment, useRef } from 'react';
import type { CSSProperties, PointerEvent } from 'react';
import { ArrowDown } from 'lucide-react';
import { useInView, useSpring } from 'motion/react';
import * as m from 'motion/react-m';
import { pointerOffset } from '../motion/PointerEffects';
import { useMotionPreferences } from '../motion/SiteMotion';
import { ProductSlideshow } from './ProductSlideshow';
import './HeroSection.css';

interface HeroSectionProps {
  slideshowSuspended: boolean;
}

const headline = 'Break the corporate stranglehold on your rig.';

const heroProducts = [
  {
    id: 'r10',
    name: 'R10 Air Proportioner',
    image: '/assets/landing/r10-workshop.webp',
    imageAlt: 'Blue RFE R10 Air Proportioner standing under a workshop light',
  },
  {
    id: 'air-purge-gun',
    name: 'ProForce Air Purge Gun',
    image: '/assets/landing/proforce-workshop.webp',
    imageAlt: 'Black RFE ProForce Air Purge Gun on a lit workbench',
  },
];

export function HeroSection({ slideshowSuspended }: HeroSectionProps) {
  const { desktop } = useMotionPreferences();
  const section = useRef<HTMLElement>(null);
  const visible = useInView(section);
  const lightX = useSpring(0, { stiffness: 60, damping: 20 });
  const lightY = useSpring(0, { stiffness: 60, damping: 20 });

  function followLight(event: PointerEvent<HTMLElement>) {
    if (event.pointerType !== 'mouse') return;
    const { x, y } = pointerOffset(event);
    lightX.set(x * 82);
    lightY.set(y * 46);
  }

  function resetLight() {
    lightX.set(0);
    lightY.set(0);
  }

  return (
    <section
      className="hero"
      aria-labelledby="hero-title"
      ref={section}
      onPointerMove={desktop ? followLight : undefined}
      onPointerLeave={desktop ? resetLight : undefined}
      onPointerCancel={desktop ? resetLight : undefined}
    >
      <div className="hero-atmosphere" aria-hidden="true" data-active={desktop && visible}>
        <div className="hero-ambient-drift" />
        <m.div className="hero-spotlight" style={desktop ? { x: lightX, y: lightY } : undefined} />
      </div>
      <div className="page-shell hero-body">
        <div className="hero-copy">
          <p className="section-kicker hero-kicker">SPRAY FOAM EQUIPMENT · FAMILY-OWNED</p>
          <h1 id="hero-title" aria-label={headline}>
            {headline.split(' ').map((word, index) => (
              <Fragment key={word}>
                {index > 0 && ' '}
                <span className="hero-word-window" aria-hidden="true">
                  <span className="hero-word" style={{ '--word-index': index } as CSSProperties}>{word}</span>
                </span>
              </Fragment>
            ))}
          </h1>
          <p className="hero-intro">
            Shop spray foam machines, guns, and pumps direct from our family-owned shop, with parts and repair support.
          </p>
          <div className="hero-actions">
            <a className="button hero-primary-cta" id="hero-primary-cta" href="#quote-form">
              Get a written quote
              <span className="hero-cta-slant" aria-hidden="true" />
            </a>
            <a className="hero-secondary-link" href="#equipment">
              Browse equipment &amp; prices <ArrowDown size={16} aria-hidden="true" />
            </a>
          </div>
          <ul className="hero-proof" aria-label="Direct pricing and support">
            <li>RH500 <strong>$18,999</strong></li>
            <li>Spray Gun <strong>$985</strong></li>
            <li>Direct OEM Parts &amp; Repair</li>
          </ul>
        </div>

        <ProductSlideshow
          label="Featured equipment"
          className="hero-stage"
          eager
          suspended={slideshowSuspended}
          products={heroProducts}
          renderCaption={(product) => (
            <figcaption className="hero-placard">
              <span key={product.id}>{product.name}</span>
            </figcaption>
          )}
        />
      </div>
    </section>
  );
}
