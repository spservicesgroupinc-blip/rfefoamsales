import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Calculator, Phone } from 'lucide-react';
import { CalculatorPromo } from './CalculatorPromo';
import { PartnerApplicationForm } from './PartnerApplicationForm';
import { CALCULATOR_URL } from '../data/calculator';
import { SHORE_POWER_STARTER_RIG as rig } from '../data/equipment';
import './LaunchPartnerPage.css';

const SITE_URL = (import.meta as ImportMeta & { env?: Record<string, string | undefined> }).env
  ?.VITE_SITE_URL ?? 'https://rfefoamsales.vercel.app';

const audiences = [
  {
    title: 'Farmers and property owners',
    photo: 'landing/barn-project.jpg',
    alt: 'A truck and spray foam trailer parked outside a pole barn',
    text: 'Have a few barns to insulate? We’ll help you compare the cost of hiring a crew with buying your own rig.',
  },
  {
    title: 'Builders and contractors',
    photo: 'landing/framed-jobsite.webp',
    alt: 'A framed building ready for insulation',
    text: 'Want your crew to handle insulation in-house? We’ll walk you through the equipment and training they’d need.',
  },
  {
    title: 'New business owners',
    photo: 'turnkey-trailer-daylight.jpg',
    alt: 'A spray foam trailer in the RFE workshop',
    text: 'Tell us about a job you’d like to bid on. We’ll help you choose a rig for that kind of work.',
  },
];

function StarterPrice() {
  return (
    <div className="lp-price">
      <div className="lp-kicker">Partnership program</div>
      <p className="lp-starter-price">Get started for under $20K upfront</p>
      <p><strong>The upfront amount covers base shore-power equipment and rig assembly only.</strong> We’ll discuss additional partnership benefits, including help with branding, estimating jobs and working with customers.</p>
    </div>
  );
}

function ApplyLink() {
  return <a className="button button--primary" href="/equipment?application=1#quote-form">
    Apply to purchase <ArrowUpRight size={18} aria-hidden="true" />
  </a>;
}

function ProjectIntro() {
  return (
    <section className="lp-hero" id="shore-power-rig" aria-labelledby="lp-hero-title">
      <div className="page-shell lp-hero-inner">
        <figure className="lp-hero-photo">
          <img className="lp-hero-image" src="/assets/landing/coolers-hero.jpg" fetchPriority="high"
            alt="Two insulated drink jugs side by side on a workbench" />
        </figure>
        <div className="lp-intro" data-scroll-item="right">
          <h1 id="lp-hero-title">
            You don’t need a $400 cooler to keep drinks cold.
          </h1>
          <p className="lp-promise">You don’t need a $42,000 machine to spray foam, either.</p>
          <p className="lp-hook">What does the extra money buy?</p>
          <p>
            See how the RFE RH500 stacks up against the Graco H-30 PRO.{' '}
            <a className="lp-hero-compare" href="/compare/rh500-vs-graco-reactor-3-h-30-pro">Compare prices and specs</a>
          </p>
          <div className="lp-hero-buttons">
            <ApplyLink />
            <a className="button button--outline" href={CALCULATOR_URL} target="_blank" rel="noopener">
              <Calculator size={18} aria-hidden="true" /> Free foam calculator
            </a>
          </div>
          <p className="lp-hero-note">Rigs and proportioners require approval and training.</p>
        </div>
        <div className="lp-hero-offer" data-scroll-item="up">
          <StarterPrice />
          <div className="lp-actions">
            <a className="lp-more" href="/launch-partner">Apply for the partnership <ArrowUpRight size={17} aria-hidden="true" /></a>
          </div>
        </div>
      </div>
    </section>
  );
}

function ProjectExamples() {
  const section = useRef<HTMLElement>(null);
  const [nearby, setNearby] = useState(false);
  useEffect(() => {
    if (!section.current || !('IntersectionObserver' in window)) {
      setNearby(true);
      return;
    }
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      setNearby(true);
      observer.disconnect();
    }, { rootMargin: '200px' });
    observer.observe(section.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section ref={section} className="lp-projects" aria-labelledby="projects-title">
      <div className="page-shell lp-block">
        <h2 id="projects-title" data-scroll-item="up">What do you want to insulate?</h2>
        <div className="lp-audiences">
          {audiences.map(({ title, photo, alt, text }, index) => (
            <article key={title} data-scroll-item={index % 2 ? 'right' : 'left'}>
              <img src={nearby ? '/assets/' + photo : undefined} alt={alt} loading="lazy" decoding="async" />
              <h3>{title}</h3>
              <p>{text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function HowItWorks() {
  return (
    <section id="how-it-works" aria-labelledby="training-title">
      <div className="page-shell lp-block lp-training">
        <div data-scroll-item="left">
          <p className="lp-kicker">How we work with you</p>
          <h2 id="training-title">If we sell it to you, we teach you to run it.</h2>
          <p className="lp-lead">Whether it’s your first rig or your fifth, you can call the shop with questions long after training.</p>
        </div>
        <ol>
          <li data-scroll-item="right">
            <h3>Tell us about your work.</h3>
            <p>What will you be spraying? What equipment do you already have?</p>
          </li>
          <li data-scroll-item="right">
            <h3>We’ll go over your equipment options.</h3>
            <p>We’ll review your application and talk through power requirements, hose length and any equipment you can reuse.</p>
          </li>
          <li data-scroll-item="right">
            <h3>Get hands-on training.</h3>
            <p>We’ll show you how to run your equipment, maintain it and troubleshoot problems.</p>
          </li>
        </ol>
      </div>
    </section>
  );
}

function OwnerMessage() {
  return (
    <div className="lp-closing" id="why-rfe">
      <div className="page-shell">
        <div>
          <h2>We believe owning a spray foam business should be within reach again.</h2>
          <p>If you already own a truck or trailer, let’s see whether we can build a rig around it. That could leave more in your budget for foam, fuel and payroll.</p>
          <p className="lp-signoff">Ryan Russell, owner of RFE Foam Equipment</p>
          <a className="lp-more" href="/our-story">Read our story <ArrowUpRight size={17} aria-hidden="true" /></a>
        </div>
        <ApplyLink />
      </div>
    </div>
  );
}

function injectSeoMetadata(partnership: boolean) {
  const title = partnership ? 'Apply for the Starter Rig Partnership | RFE' : document.title;
  const description = partnership
    ? 'Explore the RFE starter rig partnership, with hands-on training and help setting up your business, building your brand and estimating jobs.'
    : document.querySelector('meta[name="description"]')?.getAttribute('content') ?? '';
  document.title = title;

  let meta = document.querySelector('meta[name="description"]') as HTMLMetaElement | null;
  if (!meta) {
    meta = document.createElement('meta');
    meta.name = 'description';
    document.head.appendChild(meta);
  }
  meta.setAttribute('content', description);
  document.querySelector('meta[property="og:title"]')?.setAttribute('content', title);
  document.querySelector('meta[property="og:description"]')?.setAttribute('content', description);

  let canonical = document.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
  if (!canonical) {
    canonical = document.createElement('link');
    canonical.rel = 'canonical';
    document.head.appendChild(canonical);
  }
  canonical.setAttribute('href', partnership ? `${SITE_URL}/launch-partner` : `${SITE_URL}/`);

  const existingJsonLd = document.getElementById('lp-json-ld');
  if (existingJsonLd) existingJsonLd.remove();
  const script = document.createElement('script');
  script.id = 'lp-json-ld';
  script.type = 'application/ld+json';
  script.text = JSON.stringify([
    {
      '@context': 'https://schema.org',
      '@type': 'Organization',
      '@id': `${SITE_URL}/#organization`,
      name: 'RFE Foam Equipment',
      url: SITE_URL,
      telephone: '+13174266473',
      contactPoint: {
        '@type': 'ContactPoint',
        telephone: '+13174266473',
        contactType: 'sales',
      },
    },
  ]);
  document.head.appendChild(script);
}

export function StarterRigPage() {
  useEffect(() => injectSeoMetadata(false), []);
  return (
    <div className="launch-partner">
      <ProjectIntro />
      <HowItWorks />
      <ProjectExamples />
      <OwnerMessage />
      <CalculatorPromo after=".lp-hero-buttons" />
    </div>
  );
}

export function LaunchPartnerPage() {
  useEffect(() => injectSeoMetadata(true), []);
  return (
    <div className="launch-partner">
      <PartnerApplicationForm>
        <div className="lp-invitation">
          <p className="lp-kicker">Starter rig partnership application</p>
          <h1 id="lp-apply-title">Tell us about your projects.</h1>
          <p>Every partner gets hands-on training with the rig. If you’re starting a business, we can also help you set it up, put together your first estimates and follow up with customers.</p>
          <StarterPrice />
          <details>
            <summary>How can you help me build my business?</summary>
            <p>We can work through a job you’re planning to bid. Together we’ll estimate materials and crew time, put the quote under your business name and talk through how to explain it to the customer.</p>
          </details>
          <details>
            <summary>What happens after I apply?</summary>
            <p>We’ll review your projects and location. If the partnership looks like a fit, we’ll invite you to an interview to discuss your goals, training and partnership terms before you commit.</p>
          </details>
          <details>
            <summary>What’s in the base rig?</summary>
            <p>The base rig includes a {new Intl.ListFormat('en-US').format(rig.includes).toLowerCase()}. You’ll need power at the jobsite. A generator isn’t included. We’ll confirm power requirements and any changes in writing.</p>
          </details>
          <a className="lp-more" href="tel:3174266473"><Phone size={18} aria-hidden="true" /> 317-426-6473</a>
        </div>
      </PartnerApplicationForm>
    </div>
  );
}
